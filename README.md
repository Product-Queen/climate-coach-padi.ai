# Climate Coach Padi.ai

A web app that gives practical climate tips based on daily habits, and safe action plans from a photo of waste, including gutters and industrial waste. It also has step-by-step guides for planting, beautifying streets, community clean-ups and healthy living. Built by Esther Onyinyechi Ugwu.

## Features

1. **Climate tips:** separate tips for food, transport and light at home, with healthy meal ideas for 3 days.
2. **Badges:** save or share a badge picture after rating the advice. No sign-up needed.
3. **Waste photo check:** upload up to 20 photos and see what waste is visible.
4. **Safe cleaning steps:** for everyday waste, gutters and small oil spills, with how to pack each kind of waste.
5. **Danger warnings:** keep away from unknown chemicals, and who to report them to.
6. **Tree planting guide**
7. **Flower planting guide**
8. **Street and road beautifying guide**
9. **Community clean-up planner**
10. **Everyday healthy living tips**

Advice is written by AI and can be wrong. It is general guidance, not expert or medical advice.

## Put it online

1. Create a Gemini API key at https://aistudio.google.com/apikey
2. Keep these files in a GitHub repository. `coach.js` must stay inside the `api` folder.
3. In Vercel, choose **Add New → Project** and import the repository. Leave Framework Preset as **Other**.
4. Under **Environment Variables**, add `GEMINI_API_KEY` with your key as the value.
5. Click **Deploy**.

Never put the key in a file on GitHub. If you add or change it in Vercel later, redeploy.

## See how people use it

The app can save each request and the advice given to a Google Sheet. The same row also holds the Yes/No rating, comment, first-time answer, random tester ID, and whether the person tapped "I did it!" or added an after photo. Photos are never saved.

1. Open https://script.google.com, start a new project and paste in `google-sheet-script.gs`.
2. Run `setup` once. It creates the sheet and prints its link.
3. Choose **Deploy → New deployment → Web app**. Execute as **Me**, access **Anyone**.
4. In Vercel, add the web app link as `SHEET_URL`, then redeploy.

Keep that link private, because anyone who has it can add rows.

## Collect feedback

Create a Google Form, then paste its link into `FEEDBACK_URL` in `index.html`.

## If the coach says it is busy

Open the project in Vercel and check **Logs**. The usual causes are a wrong key, a used-up free limit or a retired model. Models are listed at the top of `api/coach.js`.
