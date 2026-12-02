---
name: plan-and-make-ai-video
description: Plan a new video in a format that already works (from a viral-format-breakdown report or a format the user describes), for the user's topic or business, then make it with Buzzfy's image and video tools. Suggests ideas, writes the script, plans people, world and shots, writes every prompt with its reference images, generates with the user's approval at every gate, checks each video chunk, and ends with simple edit and posting tips. Use when the user wants to make a video in a studied format, plan an AI video or episode, or continue an AI video series.
metadata:
  version: "1.0.0"
---

<!-- Generated from src/lib/workflows/catalog.ts in Buzzfy's app repo by scripts/write-plugin-skills.ts. Edit it there, not here. -->

# Plan and make an AI video in a viral format

This is the Buzzfy workflow at https://buzzfy.co/workflows/plan-and-make-ai-video. Run the prompt below as if the user had sent it: "I", "me" and "my" mean the user.

Plan a new video for me in a format that already works, then make it with Buzzfy's image and video tools. Ask me to approve every step before you go on.

STEP 1. THE FORMULA AND ANY SERIES
- Look for a report.md from the viral-format-breakdown workflow (in this project, or one I point to) and read all of it: the format, beats, hook formula, pace, world and camera notes, writing rules, what the hits do differently.
- If there is none, explain in two or three plain sentences what viral-format-breakdown does (it studies the latest reels of an account whose videos all follow one format and do well, and writes the formula) and ask me for an account like that. If I'd rather not, plan from a format I describe, and say the plan will be weaker.
- Look for an existing series: a series.md, or a folder of earlier work (character notes, location notes, earlier plans, reference images). If there's a folder but no series.md, write one into this project from what's there; never change my files. A series' cast, world and approved images are fixed inputs: reuse them, and never repeat a past idea or line (past means made or posted). When my series and the report disagree, my series wins; list each conflict in the plan.

STEP 2. WHAT THIS VIDEO IS FOR
Ask only what you don't already know, in one short message:
- A business or product: what it sells, where, what may and may not be shown, and the photos I have (the place, the products; garments from photos of real people cropped below the chin).
- Personal or entertainment (comedy, a story, education, anything else): the topic, who it's for, my own world if I have one (recurring characters, a persona, a setting), and where the material comes from. If it's about my job, remind me in one line to keep real people unidentifiable.
- For everyone: who appears (AI-made characters only, or me; a real person's likeness only if it's me or someone I say has agreed), who speaks (the characters, a narrator, or nobody), the language, anything off-limits.

STEP 3. IDEAS
- Write 4 to 6 short ideas in the part of the format that changes from video to video. Each must have the engine the report says the format runs on. Next to each: the report's winning pattern it uses, and how easy it is to generate well.
- Nothing comes from the reference account: no lines, characters, scripts or exact premises.
- Recommend one with a reason, then wait for my pick or changes.

STEP 4. THE SCRIPT
- Follow the report's beats, hook formula, pace and writing rules. Give every spoken line or beat a physical action and a delivery note (the video model acts what you write); for narration, the picture for each line; with no words, an action and a picture per beat. Use the report's pace: about 3 words a second for dialogue, silent beats at least 2 seconds, no shot under about 1.3 seconds.
- Put the script in a file I can edit. Show it to me and wait for my approval or changes. Read it again before every later step.

STEP 5. PEOPLE AND WORLD
- People (only if the format has them): a card each with name and role, how to recognise them (face and hair, or for cartoon characters the costume, headwear and colours), outfit item by item and which hand holds what, energy, voice if the video model speaks for them, what they never do. Behaviour carries the video, never identity: no mocking of a nationality, religion, culture, group, illness or disability. No real brand logos. Each card ends with an identity block and a hands block pasted word for word into every prompt that shows them. In a series an outfit change means a new sheet and new masters and keyframes; say so.
- Narrator (if narrated): who, register, pace, pronunciations.
- World: every place, its materials, colours, layout and light (one time of day and light direction per place unless the format changes the light with the story), and the camera grammar the report found. For a real place, describe it from my photos and invent nothing. Write reusable blocks (look, light, set, things to avoid). With no photos and an invented style, plan a look frame first.

STEP 6. SHOTS
- Setups (camera position, lens, framing, side, background; fixed per setup), the shot list with time ranges, eyelines and positions, continuity (what every hand holds in every shot), and video chunks in whole seconds of 2 to 30 (aim for about 27 at most), split where a change of setup or place is natural.
- Flag what generates badly with the safer version: readable text on screens or signs, more than about three people in one frame, props passed between hands, thin objects across faces, shiny metallic fabric, stray shoulders at the frame edge, a real person's face, long single takes.

STEP 7. THE GENERATION PLAN
Recommend Seedream 5.5 (buzzfy_image_gen) for images and Wan 3.0 (buzzfy_video_gen) for video. Don't discuss cost or offer lower-quality options; each tool shows its own preview.
- Order: uploads of my local files (with ig_media_upload) and any local crops, then look frame (invented style only), people sheets, world plates, masters (one per main setup or place, fixing light and positions), keyframes, video chunks. Skip what the format doesn't need; reuse series images.
- When a series already has an approved image of a setup, make it Image 1 for that setup and swap only the people, saying what of the old person must not stay. Never use a photo taken from another height as Image 1. For a new person's close-up, never use an earlier person's close-up; build it from this video's master and their sheet.
- For each step: an id, what it's for, the tool and its settings set explicitly (images: size, 1440x2560 for 9:16 frames and 2560x1440 for sheets, one image per prompt, up to 10 references; video: aspect ratio, duration in whole seconds, 1080p, audio on or off, up to 10 reference images), every reference in order as "Image 1 = ... (role)", what it depends on and which approval comes first, and the full prompt under 20,000 characters.
- A prompt holds only what the model should make; notes for me or you go elsewhere. References define faces, wardrobe, place, light and framing, never start frames; every shot opens mid-action. Video prompts in this order: look and lenses, pace and motion, references with roles, what just happened (from chunk 2), the geography of the scene (which side is which, who is never where), the world with positions and eyelines, acting (energy, inner belief, what each never does), wardrobe and hands, the shot list with every shot restating its side and background, audio (natural speech, one speaker at a time, pronunciations spelled out, or audio off if a narration is recorded first; never music, subtitles or on-screen text).
- Save plan-v1.md (readable, every prompt once in an appendix; later versions plan-v2.md and so on, never overwritten) and generation-plan.json with the same steps (id, kind, purpose, tool, settings, references with source and role, depends_on, gate, prompt). Show me the plan, flag any conflicts, and wait until I say to start generating.

STEP 8. GENERATE
- Read the plan and script again first; update prompts if I changed anything.
- Every call: preview first, show it to me, confirm only after I agree, with exactly the same arguments plus the confirm code. If I approve in Buzzfy's card, it starts by itself; if you didn't see the job id, call buzzfy_gen_status without one to list recent generations. At most 3 generations run at once; batch images in one call only when they share references and approval.
- Wait with buzzfy_gen_status, download each result named by step id and the first 8 characters of the job id, and record the job id, link, file and my verdict in generation-plan.json and a short generation-log.md.
- Gates: look frame, sheets, plates and masters, keyframes, the first video prompt, the first video chunk. At each gate show the results and ask me to approve or say what to change. Mention any difference from the plan in one short line; don't push re-runs for small details. Re-run only when I ask, with my change written into the prompt. If the same change fails twice, stop and tell me the likely cause.
- Check each video chunk: transcribe it (every line there, in order, pronounced right), count the cuts, make a 2-frames-per-second contact sheet, and look at faces, hands, eyelines, sides and stray shoulders. A problem in one chunk becomes an explicit rule in the chunks still to come.
- If a generation fails, give me the tool's reason; retrying won't help until the cause is fixed.

STEP 9. HAND OVER, WITH EDIT AND POSTING TIPS
- Give me the clips in order, the notes per chunk (what to trim or crop), and update series.md with the new reference images.
- Edit tips, short: keep it fast-paced; cut silences and any AI mistakes; tighten the gaps between lines; add subtitles in the format's style; a simple colour grade so all shots match; background music or sound effects where the format uses them, and a voice effect only if needed.
- Posting tips, short: turn on the AI label on both Instagram and YouTube (the platforms ask for it on realistic AI video, and labelling it yourself is better than being flagged later); use the caption pattern and cover choice from the report; post at the account's usual rhythm.
