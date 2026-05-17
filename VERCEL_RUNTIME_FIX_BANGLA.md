# Vercel Function Runtime Error Fix

যদি Vercel-এ এই error দেখায়:

```text
Function Runtimes must have a valid version, for example `now-php@1.0.0`.
```

কারণ: `vercel.json`-এ custom `functions.runtime` config দেওয়া ছিল। Vercel Vite + Serverless API route নিজে detect করতে পারে, তাই custom runtime দরকার নেই।

## Fixed vercel.json

```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "installCommand": "npm install"
}
```

## Vercel Settings

```text
Framework Preset: Vite
Install Command: npm install
Build Command: npm run build
Output Directory: dist
Root Directory: যেখানে package.json আছে
```

## তারপর

1. GitHub-এ updated files upload/commit করুন।
2. Vercel → Deployments → Redeploy দিন।
3. Environment Variables আগের মতো থাকবে।
