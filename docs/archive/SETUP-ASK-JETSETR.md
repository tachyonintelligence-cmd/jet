# Jetsetr website updates

## Run locally
1. Extract this project.
2. In PowerShell, run `npm.cmd install`.
3. Copy `.env.example` to `.env.local`.
4. Add your OpenAI API key to `.env.local`:
   `OPENAI_API_KEY=your_real_key`
5. Optionally set `OPENAI_MODEL=gpt-5.5`.
6. Run `npm.cmd run dev` and open the local URL shown by Next.js.

## AI assistant
Ask Jetsetr calls the OpenAI Responses API from the server route at
`app/api/ask-jetsetr/route.ts`. The API key is read only on the server and
must never be placed in a `NEXT_PUBLIC_` variable or browser code.
API usage is billed separately by OpenAI. The assistant is presented as
Jetsetr's AI travel assistant; it does not secretly copy/paste from the
ChatGPT website or impersonate a human/ChatGPT.

## Notes
- The opening full-screen brand intro has been removed from the root layout.
- The brand logo no longer runs its delayed pop-in animation.
- Added responsive layout safeguards and keyboard focus styles.
- Verify the production build and test pages on desktop and mobile before deployment.
