This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.



# Dynamic Routes, Loading and Error

## Project Description

This project demonstrates dynamic routing, loading screens,
error handling, and not-found pages using Next.js 16.

It contains three sample projects:
- LifeNEST
- SafePath
- Student Registration System

## Guide Questions

### 1. Why do we await params in Next.js 16?

We use await params because Next.js 16 provides route
parameters asynchronously. Awaiting it allows us to get
the slug before displaying the correct project.

### 2. When does loading.tsx show, and when does error.tsx show?

loading.tsx appears while the page is waiting for data
or processing. error.tsx appears when an unexpected
error happens while loading the page.

### 3. Why must error.tsx start with "use client"?

It must start with "use client" because error handling
uses client-side features such as buttons, event handlers,
and interactive functions.


# Activity: Next.js Server and Client Components

## 1. Which of your files are Client Components, and why?

The project-search.tsx and favorite-button.tsx are Client Components. They need client-side interaction because users can search for projects and click the Favorite button.

## 2. Why is your /projects page not a Client Component?

The /projects page is a Server Component because it gets the project data from the server and displays the list. It does not need client-side interaction.

## 3. How does the list get from the server page to the search box?

The /projects page passes the project list to the ProjectSearch component through props. The search component receives the data and uses it to filter projects when the user types.

