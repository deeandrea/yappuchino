const { EmbedBuilder } = require('discord.js');

const config = require('../config');
const { safeReply } = require('../utils/discord');

const ANILIST_URL = 'https://graphql.anilist.co';
const ROUND_MS = 45_000;
const HINT_1_MS = 15_000;
const HINT_2_MS = 30_000;
const PER_PAGE = 50;
const MAX_PAGE = 3; // only the top 150 most popular anime (3 pages x 50)

// channelId -> true while a round is running, so only one game per channel
const activeGames = new Map();

const QUERY = `
query ($page: Int, $perPage: Int) {
  Page(page: $page, perPage: $perPage) {
    media(type: ANIME, sort: POPULARITY_DESC, isAdult: false) {
      id
      title { romaji english native }
      synonyms
      description(asHtml: false)
      genres
      format
      episodes
      seasonYear
      siteUrl
      coverImage { large }
    }
  }
}`;

async function fetchRandomAnime() {
  const page = Math.floor(Math.random() * MAX_PAGE) + 1;

  const res = await fetch(ANILIST_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ query: QUERY, variables: { page, perPage: PER_PAGE } }),
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) throw new Error(`anilist responded with ${res.status}`);

  const json = await res.json();
  const pool = (json.data?.Page?.media || []).filter(
    (m) => m.description && m.description.length > 60,
  );
  if (!pool.length) throw new Error('anilist returned no usable anime');

  return pool[Math.floor(Math.random() * pool.length)];
}

// ---------- text helpers ----------

const normalize = (str) =>
  str
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function levenshtein(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
  }
  return dp[a.length][b.length];
}

// every raw title we should accept (and hide from the synopsis)
function getTitleVariants(anime) {
  const raw = [
    anime.title.romaji,
    anime.title.english,
    anime.title.native,
    ...(anime.synonyms || []),
  ].filter(Boolean);

  const variants = new Set();
  for (const title of raw) {
    variants.add(title);
    // "Attack on Titan: The Final Season" -> also accept "Attack on Titan"
    const main = title.split(':')[0].trim();
    if (main.length >= 4) variants.add(main);
  }
  return [...variants];
}

function isCorrect(guess, acceptedAnswers) {
  const g = normalize(guess);
  if (!g) return false;

  return acceptedAnswers.some((answer) => {
    if (g === answer) return true;
    // forgive small typos on longer titles
    if (answer.length >= 6) {
      const allowed = Math.min(2, Math.floor(answer.length / 6));
      return levenshtein(g, answer) <= allowed;
    }
    return false;
  });
}

function buildSynopsis(anime, variants) {
  let text = anime.description
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/\(Source:[^)]*\)/gi, '')
    .replace(/\[Written by[^\]]*\]/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  // hide the title if the synopsis gives it away (longest first)
  const hide = [...variants].sort((a, b) => b.length - a.length);
  for (const title of hide) {
    text = text.replace(new RegExp(escapeRegex(title), 'gi'), '▒▒▒');
  }

  if (text.length > 350) {
    text = text.slice(0, 350).replace(/\s+\S*$/, '') + '…';
  }
  return text;
}

function displayTitle(anime) {
  const { romaji, english } = anime.title;
  if (english && romaji && english.toLowerCase() !== romaji.toLowerCase()) {
    return `${romaji} (${english})`;
  }
  return romaji || english || anime.title.native;
}

// ---------- command ----------

module.exports = {
  name: 'guessanime',
  aliases: ['ga', 'guess'],
  category: 'Fun',
  description: 'guess the anime fwom a synopsis and hints!',
  usage: 'guessanime',
  async execute({ message }) {
    const channelId = message.channel.id;

    if (activeGames.has(channelId)) {
      return safeReply(message, { content: "there's awweady a game going in this channew!" });
    }
    activeGames.set(channelId, true);

    let anime;
    try {
      anime = await fetchRandomAnime();
    } catch (err) {
      activeGames.delete(channelId);
      console.error('[guessanime] fetch failed:', err.message);
      return safeReply(message, { content: 'anywist is being shy wight now, twy again in a bit!' });
    }

    const variants = getTitleVariants(anime);
    const accepted = [...new Set(variants.map(normalize))].filter(Boolean);
    const synopsis = buildSynopsis(anime, variants);

    const startEmbed = new EmbedBuilder()
      .setColor(config.BOT_COLOR)
      .setTitle('guess the anime!')
      .setDescription(`> ${synopsis}`)
      .setFooter({
        text: `you have ${ROUND_MS / 1000}s • type youw guess • say "skip" to give up`,
      });

    try {
      await safeReply(message, { embeds: [startEmbed] });
    } catch (err) {
      activeGames.delete(channelId);
      throw err;
    }

    const send = (payload) => message.channel.send(payload).catch(() => {});

    // hints unlock as the round goes on
    const hintTimers = [
      setTimeout(() => {
        const genres = anime.genres?.length ? anime.genres.join(', ') : 'unknown';
        send(`💡 **hint 1:** genwes: ${genres}`);
      }, HINT_1_MS),
      setTimeout(() => {
        const parts = [];
        if (anime.format) parts.push(anime.format.replace(/_/g, ' '));
        if (anime.seasonYear) parts.push(String(anime.seasonYear));
        if (anime.episodes) parts.push(`${anime.episodes} eps`);
        const first = (anime.title.romaji || anime.title.english || '?')[0].toUpperCase();
        send(`💡 **hint 2:** ${parts.join(' • ')} • stawts with **${first}**`);
      }, HINT_2_MS),
    ];

    let winner = null;

    const collector = message.channel.createMessageCollector({
      filter: (m) => !m.author.bot,
      time: ROUND_MS,
    });

    collector.on('collect', (m) => {
      const content = m.content.trim();

      if (['skip', 'giveup', 'give up'].includes(content.toLowerCase())) {
        collector.stop('skipped');
        return;
      }

      if (isCorrect(content, accepted)) {
        winner = m;
        collector.stop('guessed');
      }
    });

    collector.on('end', async (_collected, reason) => {
      hintTimers.forEach(clearTimeout);
      activeGames.delete(channelId);

      try {
        const reveal = new EmbedBuilder()
          .setColor(config.BOT_COLOR)
          .setURL(anime.siteUrl)
          .setThumbnail(anime.coverImage?.large || null);

        if (reason === 'guessed' && winner) {
          reveal
            .setTitle(`${winner.author.username} got it!`)
            .setDescription(`it was **${displayTitle(anime)}** ♡`);
          await safeReply(winner, { embeds: [reveal] });
        } else {
          reveal
            .setTitle(reason === 'skipped' ? 'wound skipped!' : "time's up!")
            .setDescription(`it was **${displayTitle(anime)}**`);
          await send({ embeds: [reveal] });
        }
      } catch (err) {
        console.error('[guessanime] failed to send reveal:', err.message);
      }
    });
  },
};