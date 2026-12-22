<!--
  The pictures are drawn by tools/build.mjs (plain Node 18+, no packages).

  Project covers live in assets/projects/. The mountain, the contest ratings
  and the pull-request badges are redrawn every day from the GitHub, LeetCode,
  Codeforces and CodeChef APIs by .github/workflows/pixel-panels.yml and served
  from the `output` branch. The mountain is drawn twice, by day and by night:
  sky/ is a small Vercel function that shows the one for the time in India.
-->

<img src="https://transmogrify-mountain.vercel.app/mountain.svg" width="100%" alt="Himanshu Chandela, software engineer. The last year of GitHub contributions drawn as a mountain range: one peak per week, higher for busier weeks, with a flag on the best week and one tree for every active day. The sun is out from 6 am to 6 pm in India, and the moon at night.">

<p align="center"><sub>My GitHub contributions, redrawn daily. Each peak is a week, each tree is an active day, and the sky follows the time in India.</sub></p>

I build desktop apps and computer vision that runs in the browser, solve contest problems in C++, and fix bugs in open-source projects. [Portfolio](https://transmogrify-cell.github.io/portfolio/) · [LinkedIn](https://www.linkedin.com/in/himanshu-chandela-5947a6212/)

<p align="center">
  <a href="https://leetcode.com/u/cogentHeisnberg/"><img src="https://raw.githubusercontent.com/transmogrify-cell/transmogrify-cell/output/leetcode.svg" width="264" alt="LeetCode contest rating and badge"></a>
  <a href="https://codeforces.com/profile/himcha2006"><img src="https://raw.githubusercontent.com/transmogrify-cell/transmogrify-cell/output/codeforces.svg" width="264" alt="Codeforces rating and rank"></a>
  <a href="https://www.codechef.com/users/smack_flame_26"><img src="https://raw.githubusercontent.com/transmogrify-cell/transmogrify-cell/output/codechef.svg" width="264" alt="CodeChef rating and stars"></a>
</p>

## Projects

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://rice.flakethread.com/"><img src="assets/projects/rice.svg" width="100%" alt="Rice floating over a code editor, with three screenshots attached to one question"></a>
      <br><b><a href="https://rice.flakethread.com/">Rice</a></b>
      <br>An AI panel that floats over your desktop on Mac and Windows. Capture several screenshots, ask one question, and use your own Claude, ChatGPT, Gemini or DeepSeek account.
      <br><sub>Swift, JavaScript</sub>
    </td>
    <td width="50%" valign="top">
      <img src="assets/projects/flake-finance.svg" width="100%" alt="Bills being scanned into three ledgers, each depreciating the same asset its own way">
      <br><b>Flake Finance</b> · Private code
      <br>A fixed asset register for Indian companies. It reads uploaded bills and statements, leaves only the exceptions to the accountant, and depreciates each asset in statutory, tax and management books.
      <br><sub>Python, FastAPI, Next.js, PostgreSQL</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://transmogrify-cell.github.io/tm-clone/smart-vision-trainer/"><img src="assets/projects/smart-vision.svg" width="100%" alt="A camera view with boxes around a person and a cup, and keypoints on a hand"></a>
      <br><b><a href="https://transmogrify-cell.github.io/tm-clone/smart-vision-trainer/">Smart Vision Trainer</a></b> · <a href="https://github.com/transmogrify-cell/tm-clone/tree/main/smart-vision-trainer">Code</a>
      <br>Finds everyday objects, faces and hands in your webcam as soon as it loads, then learns the classes you add yourself. Images never leave the browser.
      <br><sub>TypeScript, React, TensorFlow.js</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://transmogrify-cell.github.io/person-recognizer/"><img src="assets/projects/person-recognizer.svg" width="100%" alt="A cropped face matched to the name Alice, ahead of Bob and Unknown"></a>
      <br><b><a href="https://transmogrify-cell.github.io/person-recognizer/">Person Recognizer</a></b> · <a href="https://github.com/transmogrify-cell/person-recognizer">Code</a>
      <br>Add photos of the people you choose, train in the browser, and get precision and recall for each person. It says "Unknown" when it isn't sure.
      <br><sub>TypeScript, React, TensorFlow.js</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://transmogrify-cell.github.io/image-classifier/"><img src="assets/projects/image-trainer.svg" width="100%" alt="Apple and banana photos flowing into a Train button, then an apple being recognised"></a>
      <br><b><a href="https://transmogrify-cell.github.io/image-classifier/">Image Trainer</a></b> · <a href="https://github.com/transmogrify-cell/image-classifier">Code</a>
      <br>Collect images, train a classifier and test it live on one page. A <a href="https://github.com/transmogrify-cell/tm-clone">TypeScript version</a> also exports to Keras and TensorFlow Lite.
      <br><sub>JavaScript, TensorFlow.js</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/transmogrify-cell/predictplay"><img src="assets/projects/predictplay.svg" width="100%" alt="A football pitch next to a card of match odds"></a>
      <br><b><a href="https://github.com/transmogrify-cell/predictplay">PredictPlay</a></b>
      <br>A sports-betting simulator with fixtures, bet slips and a demo wallet. No real money, everything is saved in the browser.
      <br><sub>JavaScript, React, Tailwind CSS</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/transmogrify-cell/SalaryPrediction"><img src="assets/projects/salary-prediction.svg" width="100%" alt="A scatter plot of pay against experience with a fitted curve and a prediction form"></a>
      <br><b><a href="https://github.com/transmogrify-cell/SalaryPrediction">SalaryPrediction</a></b>
      <br>Estimates a developer's salary from country, education and experience, trained on the Stack Overflow survey.
      <br><sub>Python, scikit-learn, Streamlit</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://github.com/transmogrify-cell/EDA-ShoppingTrends-Analysis."><img src="assets/projects/shopping-trends.svg" width="100%" alt="A bar chart, a ring chart and a correlation matrix of shopping data"></a>
      <br><b><a href="https://github.com/transmogrify-cell/EDA-ShoppingTrends-Analysis.">ShoppingTrends EDA</a></b>
      <br>A notebook on how spending changes with age, gender, product category, subscription and payment method.
      <br><sub>Python, pandas, seaborn</sub>
    </td>
  </tr>
</table>

Also: Bus Adda, Fact Club and AI Video Metadata [on my portfolio](https://transmogrify-cell.github.io/portfolio/#projects).

## Open source

| Project | What it fixes | PR | State |
| :-- | :-- | :-- | :-- |
| **SoapyRemote** | A client no longer spins at 100% CPU when the server drops the connection mid-message | [#113](https://github.com/pothosware/SoapyRemote/pull/113) | <img src="https://raw.githubusercontent.com/transmogrify-cell/transmogrify-cell/output/pr-soapyremote.svg" height="20" alt="Current state of the pull request"> |
| **InvenTree** | Repair orders consume serialized stock, and only stock that is available can be allocated. Goes into [InvenTree #12072](https://github.com/inventree/InvenTree/pull/12072) | [#1](https://github.com/adityakrmishra/InvenTree/pull/1) | <img src="https://raw.githubusercontent.com/transmogrify-cell/transmogrify-cell/output/pr-inventree.svg" height="20" alt="Current state of the pull request"> |
| **React** | A server-rendered fallback stays on screen, instead of restarting, when its content suspends during hydration | [#38174](https://github.com/react/react/pull/38174) | <img src="https://raw.githubusercontent.com/transmogrify-cell/transmogrify-cell/output/pr-react.svg" height="20" alt="Current state of the pull request"> |
| **Cline** | Connections without the Hub token can only reach sessions in the Hub's own workspace | [#15406](https://github.com/cline/cline/pull/15406) | <img src="https://raw.githubusercontent.com/transmogrify-cell/transmogrify-cell/output/pr-cline.svg" height="20" alt="Current state of the pull request"> |
| **microG** | Remote DroidGuard builds, connects, and reports the real error when a session fails to start. Goes into [microG #3841](https://github.com/microg/GmsCore/pull/3841) | [#17](https://github.com/woahwhattheheck/GmsCore/pull/17) | <img src="https://raw.githubusercontent.com/transmogrify-cell/transmogrify-cell/output/pr-gmscore.svg" height="20" alt="Current state of the pull request"> |
| **auditpulse** | The contract scanner recognises authorization macros such as `only_owner` | [#61](https://github.com/Emmanuel-Ugochukwu1/auditpulse-core/pull/61) | <img src="https://raw.githubusercontent.com/transmogrify-cell/transmogrify-cell/output/pr-auditpulse.svg" height="20" alt="Current state of the pull request"> |
