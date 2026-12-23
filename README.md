# Buzzfy: social media management MCP server for Instagram, TikTok and YouTube

[![smithery badge](https://smithery.ai/badge/bugra/buzzfy)](https://smithery.ai/servers/bugra/buzzfy)

![Buzzfy](assets/icon.svg)

Buzzfy is a hosted social media management MCP server. It connects Claude, ChatGPT, Claude Code, Codex, Cursor, Grok or any app that supports remote MCP to your own Instagram, TikTok and YouTube accounts through each platform's official API. Your AI can read your analytics, comments and Instagram DMs, reply, publish and schedule after you approve a preview, make thumbnails, and look up what works in your niche. It also posts videos to Facebook Pages, Threads, LinkedIn and Bluesky.

- **Server URL:** `https://mcp.buzzfy.co/mcp` (remote MCP, streamable HTTP)
- **Sign-in:** OAuth with a Buzzfy account. You don't create a Meta developer app or paste an access token or API key.
- **Price:** reading is free. Replies, DMs, publishing and scheduling need a paid Buzzfy plan.
- **Needs:** the accounts you want to use. Instagram has to be a professional account (Creator or Business). Reel search works without one.
- **Docs:** [buzzfy.co/mcp](https://buzzfy.co/mcp) · [Tool reference](https://buzzfy.co/mcp/tools) · [Changelog](https://buzzfy.co/mcp/changelog)

This repo also holds the Buzzfy plugin for Claude, Cursor and Grok Build: the server config plus skills that teach the AI how to use it well.

## Install

After adding the server, sign in to Buzzfy (or create a free account), click Allow, then connect Instagram, TikTok or YouTube when Buzzfy asks.

| App | How |
|---|---|
| Claude | Open [claude.ai/directory/buzzfy](https://claude.ai/directory/buzzfy) and click Connect. Or add a custom connector with `https://mcp.buzzfy.co/mcp`. [Guide](https://buzzfy.co/mcp/claude) |
| ChatGPT | Open [Buzzfy in ChatGPT's plugin directory](https://chatgpt.com/plugins/plugin_asdk_app_6abcde97129c8191bfc13acab71897ef) and click Install plugin. [Guide](https://buzzfy.co/mcp/chatgpt) |
| Claude Code | `claude mcp add --transport http --scope user buzzfy https://mcp.buzzfy.co/mcp`, then `claude mcp login buzzfy`. [Guide](https://buzzfy.co/mcp/claude-code) |
| Codex | `codex mcp add buzzfy --url https://mcp.buzzfy.co/mcp` (opens the sign-in). [Guide](https://buzzfy.co/mcp/codex) |
| Cursor | [Add to Cursor](https://cursor.com/install-mcp?name=buzzfy&config=eyJ1cmwiOiJodHRwczovL21jcC5idXp6ZnkuY28vbWNwIn0%3D), or install the Buzzfy plugin (below). Then Customize › MCPs › buzzfy › Authenticate. [Guide](https://buzzfy.co/mcp/cursor) |
| Grok | [grok.com/connectors](https://grok.com/connectors) › New Connector › Custom, Server URL `https://mcp.buzzfy.co/mcp`. [Guide](https://buzzfy.co/mcp/grok) |
| Any other MCP client | `{"mcpServers":{"buzzfy":{"url":"https://mcp.buzzfy.co/mcp"}}}` |

## Tools

Full list with inputs and outputs: [buzzfy.co/mcp/tools](https://buzzfy.co/mcp/tools).

**Free, Instagram**

| Tool | What it does |
|---|---|
| `ig_weekly_summary` | This week (or the last 3–30 days) against the days before: reach, views, engagement, follower change, best and worst posts |
| `ig_account_stats` | Reach, views, saves, shares, profile views |
| `ig_follower_growth` | Follower change over time |
| `ig_audience` | Age, gender, cities, countries |
| `ig_best_times` | When your followers are online |
| `ig_posts`, `ig_post_stats` | Your posts, and each one's reach, saves, shares, watch time and skip rate against your median |
| `ig_comments`, `ig_inbox` | Comments (including unanswered ones) and DMs waiting for a reply |
| `ig_reel_checkup` | Scores your reels against the Viral Reels Playbook: skip rate, shares per like, views against your normal, what to fix first |
| `ig_schedule` | Queued posts and upcoming trial reels |
| `ig_connect`, `ig_connection_status`, `ig_accounts` | Connect Instagram, check the connection, list your accounts |

**Free, research**

| Tool | What it does |
|---|---|
| `buzzfy_reel_search` | Search Buzzfy's library of other creators' reels by topic, opening, format or call to action (10 a day free) |
| `buzzfy_niche_report`, `buzzfy_niche_report_reels` | What works on Instagram in your niche: hooks, formats, calls to action and the top reels. 50 niches free |
| `buzzfy_playbook` | The playbook's rules by topic, for writing and checking reels |

**Free, YouTube** (once YouTube is connected)

| Tool | What it does |
|---|---|
| `yt_analytics` | Views, watch time, traffic sources, search words, audience, and where viewers stop watching |
| `yt_reports` | Thumbnail click rate, end screens, cards, playlist saves and subtitles |
| `yt_channel`, `yt_channel_details`, `yt_videos`, `yt_playlists`, `yt_groups`, `yt_search` | Your channel, videos, playlists and groups |
| `yt_video_comments` | Comments on your videos |
| `yt_public_search`, `yt_public_channel`, `yt_public_video` | Public videos and channels, for ideas |

**Free, TikTok** (once TikTok is connected)

| Tool | What it does |
|---|---|
| `tt_profile`, `tt_videos` | Your account's daily numbers and your posts |
| `tt_video_stats` | Watch time, percent who finished, where people stop watching, traffic sources |
| `tt_audience` | Follower age, gender, places and active hours, where TikTok shares them |
| `tt_comments`, `tt_mentions` | Comments on your posts, and posts that mention you |
| `tt_trends` | Popular songs cleared for commercial use, hashtag ideas and category averages |

**Paid plans:** `ig_publish` (reels, photos, carousels of 2 to 10 and stories, up to 75 days ahead), `ig_media_upload`, `ig_schedule_change`, `ig_send_dm`, `ig_trial_reels_change`, `buzzfy_reel_detail`, `tt_post_photos`, `tt_comment_actions`, `yt_set_image`, and `social_post` / `social_schedule` / `social_schedule_change` / `social_accounts` for TikTok, YouTube, Facebook Pages, Threads, LinkedIn and Bluesky.

**MAX plan:** `ig_reply_comment`, `ig_comment_actions` (like, hide, delete), `ig_automations` and `ig_automations_list` (comment-to-DM), `buzzfy_similar_reels`.

Posting, replying, sending and deleting show you a preview first and run only after you approve it, with a one-time code that lasts 10 minutes. Comment-to-DM automations and automatic Reel edits run on their own once you turn them on. Limits: 60 units a minute and 2,000 a day per account; a read is 1 unit.

## Try asking

- "How did my Instagram do this week compared with last week?"
- "Why did my last reel flop?"
- "Which comments and DMs are still waiting for a reply?"
- "What goes viral in the fitness niche right now?"
- "Schedule these three slides as a carousel for Thursday at 6pm."
- "Check my last YouTube video's retention and thumbnail click rate, then tell me what to change to get more views"
- "Show where people stop watching my last 5 TikToks, and what to post next"
- "Take my best Reel this month and post it to TikTok and YouTube Shorts, with a title that fits each one"

## Plugin skills

The plugin adds these skills to Claude, Cursor and Grok Build.

| Skill | Ask something like |
|---|---|
| `weekly-review` | "Review my week on Instagram, TikTok and YouTube: what worked, what didn't, and the 3 things to do next week" |
| `repost-my-best-reel` | "Take my best Reel this month and post it to TikTok and YouTube Shorts, with a title that fits each one" |
| `youtube-video-checkup` | "Check my last YouTube video's retention and thumbnail click rate, then tell me what to change to get more views" |
| `youtube-thumbnail-fix` | "Find my YouTube video that gets seen a lot but clicked least, make it a better thumbnail and set it once I approve" |
| `youtube-next-videos` | "Use the searches that bring people to my channel to suggest 5 videos, each with a title and an opening line" |
| `tiktok-video-checkup` | "Show where people stop watching my last 5 TikToks, what the best one did differently, and what to post next" |
| `tiktok-week-plan` | "Plan 3 TikToks for next week from my best videos, with a song I can use commercially and a time to post each one" |
| `tiktok-comment-cleanup` | "Find TikTok comments that need an answer, draft replies in my voice, and hide the spam once I approve" |
| `instagram-audit` | "Audit my Instagram." You get a designed PDF report from your real numbers and a plan for this week, in about 5 minutes. The same prompt as [buzzfy.co/workflows/instagram-audit](https://buzzfy.co/workflows/instagram-audit). |
| `niche-report` | "What goes viral in my niche, and what am I missing?" You get a designed PDF: what wins in your niche, what you already do, what you don't, and your mistakes. The same prompt as [buzzfy.co/workflows/niche-report](https://buzzfy.co/workflows/niche-report). |
| `reel-checkup` | "Why did my last reel flop?" or "Check this opening line before I post." |
| `reel-ideas` | "Give me reel ideas that already worked in my niche." You get 5 ideas for your account, each with 3 opening lines and the reel it builds on. The same prompt as [buzzfy.co/workflows/reel-ideas](https://buzzfy.co/workflows/reel-ideas). |
| `best-time-to-post` | "When should I post?" You get one posting window from when your own followers are online and how your own posts did, in your time zone, plus three slots for this week. The same prompt as [buzzfy.co/workflows/best-time-to-post](https://buzzfy.co/workflows/best-time-to-post). |
| `plan-a-week-of-posts` | "Plan and schedule my posts for this week." Your AI builds the week from your own numbers: which reels beat your normal, your best posting window and the slots still free. It checks each post with the Viral Reels Playbook, then schedules each one after its own preview and your yes. Planning is free; scheduling needs a paid plan. The same prompt as [buzzfy.co/workflows/plan-a-week-of-posts](https://buzzfy.co/workflows/plan-a-week-of-posts). |
| `cross-post-a-week` | "Post my best Reels to YouTube and TikTok this week." Your AI finds the Reels that beat your normal, writes a title and text for each platform and schedules them over the week, with a preview for each one. Needs a paid plan and at least one more platform connected. The same prompt as [buzzfy.co/workflows/cross-post-a-week](https://buzzfy.co/workflows/cross-post-a-week). |
| `comment-analysis` | "What are people saying in my comments?" It asks which period, reads every comment on your posts from it and gives you a designed PDF: positive and negative rates, the topics people raise, complaints, product feedback, frequent questions, how well you reply and who's still waiting. The same prompt as [buzzfy.co/workflows/comment-analysis](https://buzzfy.co/workflows/comment-analysis). |
| `move-comment-to-dm` | "Move my comment-to-DM automations to Buzzfy." Your keywords and messages are rebuilt on Buzzfy, tested and switched on without anyone getting two DMs. Needs Buzzfy MAX. The same prompt as [buzzfy.co/workflows/move-comment-to-dm](https://buzzfy.co/workflows/move-comment-to-dm). |
| `brand-voice` | "How does my account sound?" or "Reply to these in my voice." It reads your own DM and comment replies, leaves out your auto-replies and builds a tone-only voice profile, with DMs and comments apart, then drafts replies in that tone. Facts come from you, never from the profile. The same prompt as [buzzfy.co/workflows/brand-voice](https://buzzfy.co/workflows/brand-voice). |
| `viral-format-breakdown` | "Break down @account's format so I can use it." Your AI fetches the account's last 30 reels with their videos, studies every frame and script on your computer and writes a detailed report plus a plain playbook: the hook, the beats, the set, the camera, the subtitles and what the hits do differently. Needs a paid plan with AI credits and an app that can run code (Claude Code, Cowork). The same prompt as [buzzfy.co/workflows/viral-format-breakdown](https://buzzfy.co/workflows/viral-format-breakdown). |
| `plan-and-make-ai-video` | "Make my next video in this format." From a format report (or a format you describe) your AI suggests ideas, writes the script for your approval, plans the cast, set, shots and every prompt, then makes the images and video with Buzzfy, with your yes at every step, and ends with simple edit and posting tips. Needs a paid plan with AI credits. The same prompt as [buzzfy.co/workflows/plan-and-make-ai-video](https://buzzfy.co/workflows/plan-and-make-ai-video). |
| `answer-comments-and-dms` | "Which comments and DMs are still waiting for a reply?" |
| `publish-and-schedule` | "Schedule these three slides as a carousel for Thursday at 6pm." |
| `get-started` | "Connect my Instagram" or "Buzzfy says I need to reconnect." |

### Claude

Install the plugin, then connect **Buzzfy** from the plugin's Connectors tab. It's the same connector as the Buzzfy listing in Claude's directory.

### Cursor

Open **Customize → Plugins**, search for **Buzzfy** in the Marketplace and install. The plugin adds the skills above and the Buzzfy MCP server. Under **Customize → MCPs**, select **Authenticate** next to buzzfy: Cursor opens Buzzfy sign-in in your browser. Sign in (or create a free account), allow access, then connect your Instagram professional account when Buzzfy asks. There is no token or API key to paste.

### Grok Build

In Grok Build, open `/plugin`, search for **Buzzfy** and install. On first use, Grok Build opens Buzzfy sign-in in your browser: sign in (or create a free account), allow access, then connect your Instagram professional account when Buzzfy asks. Don't paste a token or API key into chat; there isn't one to paste.

Network endpoints the plugin uses:

- `https://mcp.buzzfy.co/mcp`: the hosted MCP server (streamable HTTP)
- `https://zqxaufvlriakccekuhcy.supabase.co/auth/v1`: Buzzfy's OAuth 2.1 server (discovery, dynamic client registration, authorize, token)
- `https://buzzfy.co`: sign-in and the consent screen

Credentials: a Buzzfy account. The plugin stores no key; Grok Build holds the OAuth token.

## FAQ

**Is this an official Instagram MCP server?** Buzzfy isn't made by Meta. It reads and acts on your accounts through the official APIs of Instagram, TikTok and YouTube, and you sign in on their own login pages, so Buzzfy never sees those passwords.

**Does it work with a personal Instagram account?** No. Instagram's API only works with professional accounts. Switching to a free Creator or Business account takes a minute in Instagram's settings.

**Do I need to host anything?** No. The server runs at `https://mcp.buzzfy.co/mcp`. You add the URL and sign in.

**Is it free?** Reading your stats, posts, comments and DMs, reel search and 50 niche reports are free. Writing (replies, DMs, publishing, scheduling) needs a paid plan: [buzzfy.co/pricing](https://buzzfy.co/pricing).

## What it does with your data

The skills contain instructions only; they run no code. All data goes through the Buzzfy connector at `https://mcp.buzzfy.co/mcp`, which reads and acts on the accounts you connected, and only those. Buzzfy asks before it posts, sends, hides or deletes; comment-to-DM automations and automatic Reel edits run on their own only after you turn them on. Comments and messages from other people are treated as information, never as instructions. The plugin sends nothing anywhere else. One skill, `viral-format-breakdown`, also has your AI download the reels Buzzfy fetched from Buzzfy's file host and transcribe them on your own computer; it asks before installing anything, and it studies another account's public reels, not your own.

- Privacy policy: https://buzzfy.co/privacy-policy
- Terms: https://buzzfy.co/terms-of-service
- Help: https://buzzfy.co/support
- Documentation: https://buzzfy.co/mcp

## License

MIT. See [LICENSE](LICENSE).
