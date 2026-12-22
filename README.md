# Flashy Lit

![App Preview](https://imgix.cosmicjs.com/7ff01280-6a4a-11f1-8dfe-457508ece1b8-autopilot-photo-1434030216411-0b793f4b4173-1781700363169.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

An advanced, beautifully designed flashcard study application for the **GCE Ordinary Level English Literature** exam. Flashy Lit comes preloaded with a full suite of study decks, flippable flashcards, and proven study tips — all managed through [Cosmic](https://www.cosmicjs.com).

## Features

- 🃏 **Interactive flip cards** — Click any flashcard to flip between the front (question/term) and back (answer/explanation)
- 📂 **Organized study decks** — Cards grouped by literary genre (poetry, prose, drama, literary terms)
- 🎓 **Study tips section** — Curated exam-prep advice tailored to English Literature
- 🔍 **Difficulty indicators** — Each card shows its difficulty level and card type
- 💡 **Hints** — Reveal optional hints to jog your memory
- 📱 **Fully responsive** — Study seamlessly on desktop, tablet, or mobile
- ⚡ **Server-rendered** — Fast initial loads with Next.js App Router and Cosmic data fetching

## Clone this Project

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6b2a2db9beb9c3fccbb9c944&clone_repository=6a3297a0cb5ebdc34732ffcc)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: I want you to build an advanced flash card app that already comes with full suit of cards for GCE O.L exam in english litreature subject. do a reasearch to find the matirial that has to study and do not put anything outside the syllabus"

### Code Generation Prompt

> Build a Next.js application for a website called "Flashy Lit". The content is managed in Cosmic CMS with the following object types: decks, flashcards, study-tips. Create a beautiful, modern, responsive design with a homepage and pages for each content type. I want you to build an advanced flash card app that already comes with full suit of cards for GCE O.L exam in english litreature subject. do a reasearch to find the matirial that has to study and do not put anything outside the syllabus

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com) ([SDK docs](https://www.cosmicjs.com/docs))

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with a bucket containing `decks`, `flashcards`, and `study-tips` object types

### Installation

```bash
bun install
```

Set your environment variables (these are provided automatically when cloning in Cosmic):

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all decks
const { objects: decks } = await cosmic.objects
  .find({ type: 'decks' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch flashcards for a specific deck
const { objects: cards } = await cosmic.objects
  .find({ type: 'flashcards', 'metadata.deck': deckId })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

Flashy Lit reads from three Cosmic object types:

- **decks** — Study deck groupings (`title`, `description`, `genre`, `cover_image`)
- **flashcards** — Individual cards (`front`, `back`, `hint`, `deck`, `difficulty`, `card_type`)
- **study-tips** — Exam-prep tips (`title`, `content`, `related_genre`)

Connected objects (a flashcard's `deck`) are fetched using the `depth` parameter so nested data is available directly in the response. Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel

1. Push to a Git repository
2. Import the project in [Vercel](https://vercel.com)
3. Add the `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` environment variables
4. Deploy

### Netlify

1. Connect your repository
2. Set the build command to `bun run build`
3. Add the environment variables in Site Settings
4. Deploy
<!-- README_END -->