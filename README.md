# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

## 📊 GHI Dataset Structure

This project contains **Global Horizontal Irradiance (GHI)** data organized in a structured, scalable format for easy access and visualization.

---

### 📁 Folder Structure

```
public/
 └── GHI/
      ├── 2019-07/
      │     ├── 2019-07-01.csv
      │     ├── 2019-07-06.csv
      │     ├── 2019-07-11.csv
      │     ├── ...
      │
      ├── 2019-08/
      ├── 2019-09/
      └── ...
```

* Data is grouped **month-wise (`YYYY-MM`)**
* Each month contains **multiple CSV files**
* Each CSV file contains **daily GHI data**

---

### 📄 CSV Format

Each CSV file follows this format:

```
Date,GHI
YYYY-MM-DD,<numeric_value>
```

#### Example:

```
Date,GHI
2019-07-06,5.179733333
2019-07-07,4.120733333
2019-07-08,5.707991667
2019-07-09,6.469825
2019-07-10,5.811891667
```

---

### 📌 Data Details

* **Date** → Daily timestamp (`YYYY-MM-DD`)
* **GHI** → Global Horizontal Irradiance (numeric value)
* Each file contains **multiple days of data**
* Entire dataset spans across **multiple months**

---

### 🚀 Usage

This dataset can be used for:

* 📈 Data visualization (Chart.js / graphs)
* 📅 Month-wise filtering (dropdown selection)
* 📊 Aggregation & analysis
* ⚡ Time-series applications

---

### 💡 Notes

* Files are stored inside the `public/` folder for direct frontend access
* Ideal for React / Next.js projects using fetch or API routes

---
