---
title: 'Early experience with Muse: why collaboration makes an agent useful'
description: 'Why a personal agent outside work gets useful when it works with the agents of family and friends, and how to adopt one in a zero trust way, step by step.'
pubDate: '2027-01-02'
tags: [ai, collaboration]
draft: false
linkedinUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7545134342843383808/'
---

I wanted a personal agent for things outside work: one that keeps context manageable and doesn't add to what I already have to remember. I also wanted it to work with my family and friends.

That was the lens I used when I started with Muse from Meta. I got up to speed quickly, and I am delighted with what it offers so far. **Collaboration with family and friends is what brings the usefulness out.** This is my early experience, not a comparison with other bots.

I am not new to this space. For the last 7 months I have used always-on agents at work and explored others outside it. So I came to Muse with some background, and with specific things I wanted help with.

## Everything is a conversation

The first thing I noticed was speed: the whole application is remarkably responsive. It also fits into apps I already use. On my laptop I use only the browser version. On my phone I use both WhatsApp and the Muse app. I didn't have to install something new everywhere.

Here is the whole setup on one page: where I talk to my Muse, and what runs in the cloud.

```mermaid
flowchart LR
  accTitle: Where I talk to my Muse, and what runs in the cloud
  accDescr: I reach the same Muse from the browser on my laptop and the Muse app and WhatsApp on my phone, and I forward mail from my own email to its email address. My Muse runs in the cloud, with its own email address, its own computer and browser, settings I can see (System Files, Soul and Memory), and a library of documents and spaces.
  subgraph clients["Where I talk to it"]
    direction TB
    Browser["Browser<br/>on my laptop"]
    App["Muse app<br/>on my phone"]
    WA["WhatsApp<br/>on my phone"]
    Mail["My email"]
  end
  subgraph cloud["In the cloud"]
    direction TB
    MuseMail["Its own<br/>email address"]
    Muse["My Muse"]
    Computer["Its own computer,<br/>with a browser"]
    Settings["Settings I can see:<br/>System Files, Soul, Memory"]
    Library["Library:<br/>documents and spaces"]
  end
  Browser --> Muse
  App --> Muse
  WA --> Muse
  Mail -->|forward| MuseMail
  MuseMail --> Muse
  Muse --> Computer
  Muse --> Settings
  Muse --> Library
```

There are some choices that I like. For example, when I click on "Create a space", it adds a text to the chat and takes me to the Main Chat. **Everything is driven as a conversation.** Buttons are not separate flows. They are shortcuts that write into the chat, and then the work happens from there. I have used the main chat, side chats for separate topics, spaces, Muse email and the WhatsApp channel. Side chats help me keep context manageable. One topic stays in one place.

Spaces can be thought of as small apps that help you manage information through interaction. A tracker, a planner or a list does not have to stay as a long chat. It can become a page with the information arranged in a way that is easy to use, return to, update and share.

It does not require any coding experience. With natural language instructions, Muse is able to create it. I can describe what I want to manage, how I want to see it, and what actions I want to take on it. It works very nicely across laptop and mobile, and in the native app, WhatsApp and browser. That matters because the same information is available where I am, without me having to remember where I left it.

My experience of using apps so far helps a great deal here. I know what a good list, tracker or planner feels like. That experience helps me ask for experiences that work for me, instead of accepting the first arrangement.

On wider screens, Muse shows a canvas beside the chat, like other AI apps do. What I miss is **commenting on a part of the canvas**, which I rely on in the GitHub Copilot and Claude apps. Without it, I describe in a long message which section I mean. I prefer typing to voice, because it makes me slow down and be precise, so this gap pinches more.

## When my Muse works with theirs

Planning a trip with family and friends usually stalls on one thing: not everyone is available at the same time. This is where working with their Muses became the most interesting part for me. **The shared plan keeps moving without everyone in the room.** Each person gets their own to-dos and questions to answer, in their own time. Once our Muses are connected, my Muse asks theirs for information or passes it on, and each one talks to its person in the way that person prefers.

This changes the shape of a personal agent. My personal brain is only mine, and the agent I use at work is mostly for work. Muse supports talking to other people's Muses. My spouse and I keep shared to-dos in one place, and a learning tracker can be shared at home. I don't have to relay every message myself. The shared space becomes the common ground, and **my private chat stays private.** That separation matters.

Here is how that looks for a shared trip plan:

```mermaid
flowchart LR
  accTitle: How Muses collaborate on a shared plan
  accDescr: Mine holds me, my Muse and my library. I talk to my Muse in a private chat, and it stores documents and spaces, like the trip plan, in my library. Only what I share leaves my side: the trip plan is shared with a family member's or friend's Muse, on their side. The two Muses also ask each other for information or pass it on. Each private chat stays private.
  subgraph mine["Mine"]
    direction TB
    Me["Me"] <-->|private chat| MyMuse["My Muse"]
    MyMuse -->|stores| Plan["My library:<br/>trip plan<br/>(a document or space)"]
  end
  subgraph theirs["Theirs"]
    direction TB
    TheirMuse["Their Muse"] <-->|private chat| Them["Family member<br/>or friend"]
  end
  Plan -->|shared with| TheirMuse
  MyMuse <-.->|"ask for or<br/>pass on information"| TheirMuse
```

There is also a _network effect_ here: something becomes more useful to each person as more people use it. The more people in my family and friend circle who use Muse, the more useful collaboration becomes for each of us. One connection helps with one plan. More connections make more of personal life manageable in the same way.

Connecting my spouse's and friends' Muses raised one question straight away: **what all is shared?** Muse's setup questions answered it with two choices: share only what belongs to shared spaces, or share nothing and ask first each time. Still, what is shared will always be on top of people's minds, so it deserves the most attention: both people should be able to say what is shared, in plain words.

## Trust, earned in increments

I have been adopting it in a _zero trust_ model: give it only the information that is relevant. As an example, rather than connecting my Gmail account, I have so far preferred to forward relevant content as mail to Muse email. This way, I decide what goes in. I can start narrow and widen access only when there is a real need.

I think this is a useful way to adopt any personal agent. Do not begin by connecting everything. Start with one useful task. Give the information needed for that task. See how it behaves. Then decide what more to give. **Trust should be earned in increments.** It should not be given fully because the setup screen asked for it.

One thing I liked about Muse is how everything is visible to me, like System Files, Soul and Memory. That gives me **transparency and control**. I can see what it remembers and how it is instructed to behave. If something is wrong, I can correct it. This is close to how I maintain my personal brain in plain files.

The same openness holds while it works. When Muse uses a browser to find things out, I can watch it when I need to. I see the process, not only the conclusion, and that is what I want from any system I trust.

## Keeping it manageable as it grows

I wanted an agent that keeps things manageable without overloading me. Over weeks and months, that depends on how work and files are organised.

**Goals.** A goal is how Muse helps us manage something that is long term. It could run for multiple days, weeks or months. It is not only a label for a chat.

I also liked the **automatic identification of goals**. I don't always have to start with a goal: when a pattern emerges, Muse organises it as one. Follow-ups in a goal keep me on track, and its history shows how the work has moved. Like any goal system, it works best when I review it often and keep it tidy.

**File organisation.** The challenge I feel is file organisation in the library. With more usage, I will have many files, and there is no folder-like organisation. Finding relevant information may become a task. I am not yet clear how it will turn out in the long run.

Goals offer one way here. Muse organises content under goals as artefacts, so relevant files and spaces can be shown with the goal they belong to. That helps, because I do not have to search for everything in one flat list.

In the short run, I have also addressed this by setting up a file index and a monthly tidy-up schedule. The index helps me find things. The tidy-up helps me review duplicates, stale drafts and files with unclear names.

Connecting one of the supported storage services is an option, but I haven't done that yet. For now, I download important files and save them where I know I will look for them later. That is zero trust applied to files: the important copy lives where I can find it.

## Useful so far

Muse has provided what I wanted so far, and it became useful quickly because setup and daily use are driven as a conversation. **Working with the Muses of family and friends is what brings the usefulness out.**

The parts I value most are not only the features. They are the choices behind them. Share explicitly. Give only relevant information. Keep memory and instructions visible. Let me see the browser when needed. Organise work as goals when a pattern emerges.

The free tier matters too; Muse offers one at the time of writing. It lets more of my family and friends join in, which is what makes collaboration work. Personal use is a convenience, and like other conveniences, I would be okay to pay for it.

One feature I am still learning is Ideas. As I understand, this is where Muse proactively suggests what more I can do with its help. Most things start with me asking; Ideas starts from Muse's side. I am still figuring out the most effective way to use it.

The open question for me is the long run. Files, memory and goals will keep growing. I will need to review and keep them tidy. If that stays manageable, this will become a regular part of how I manage things outside work.
