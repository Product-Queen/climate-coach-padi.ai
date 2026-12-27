# Climate Coach Padi.ai

A web app that gives practical climate tips based on daily habits, and safe action plans from a photo of waste, including gutters and industrial waste. It also has step-by-step guides for planting, beautifying streets, community clean-ups and healthy living. Built by Esther Onyinyechi Ugwu.

## Put it online

1. Create a Gemini API key at https://aistudio.google.com/apikey
2. Keep these files in a GitHub repository. `coach.js` must stay inside the `api` folder.
3. In Vercel, choose **Add New → Project** and import the repository. Leave Framework Preset as **Other**.
4. Under **Environment Variables**, add `GEMINI_API_KEY` with your key as the value.
5. Click **Deploy**.

Never put the key in a file on GitHub. If you add or change it in Vercel later, redeploy.

## Collect feedback

Create a Google Form, then paste its link into `FEEDBACK_URL` in `index.html`.

## If the coach says it is busy

Open the project in Vercel and check **Logs**. The usual causes are a wrong key, a used-up free limit or a retired model. Models are listed at the top of `api/coach.js`.
