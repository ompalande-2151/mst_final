require("@babel/register")({
  presets: ["@babel/preset-env", "@babel/preset-react"],
  extensions: [".js", ".jsx"],
  ignore: [/node_modules/]
});

require("dotenv").config();
const express = require("express");
const path = require("path");
const fs = require("fs").promises;
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const { StaticRouter } = require("react-router-dom/server");
const axios = require("axios");
const { Helmet } = require("react-helmet");
const BlogDetails = require("./src/containers/Pages/BlogDetails").default;
// const Blog = require("./src/containers/Pages/Blog").default;
const NewsDetails = require("./src/containers/Pages/NewDetails").default;
// const About = require("./src/components/About").default;
const BlockValidationProcess =
  require("./src/components/BlockValidationProcess").default;
const DaoAndMstChain = require("./src/components/DaoAndMstChain").default;
const Evm = require("./src/components/Evm").default;
const BuildOnMST = require("./src/components/BuildOnMST").default;
const Community = require("./src/pages/Community").default;
// const TeamAndPartners = require("./src/pages/TeamAndPartners").default;
const FractionalNode = require("./src/components/FractionalNode").default;
const Ambassador = require("./src/components/Ambassador").default;
const Transparency = require("./src/components/Transparency").default;
const DynamicComp = require("./src/components/DynamicComp").default;
const Home = require("./src/containers/Pages/Home").default;
const MstResearchProgram =
  require("./src/components/MstResearchProgram").default;
const ContactUs = require("./src/containers/Pages/ContactUs").default;
const Vision = require("./src/containers/Pages/Vision").default;
const EcoSystem = require("./src/containers/Pages/EcoSystem").default;
const AmlPolicy = require("./src/containers/Pages/AmlPolicy").default;
const KycPolicy = require("./src/containers/Pages/KycPolicy").default;
// const Cancellation = require("./src/containers/Pages/Cancellation").default;
const Terms = require("./src/containers/Pages/Terms").default;
const Privacy = require("./src/containers/Pages/Privacy").default;
const Blog = require("./src/containers/Pages/Blog").default;
const app = express();
const PORT = process.env.PORT || 3007;

const staticRoutes = {
  // "/": Home,
  // "/about-mst": About,
  "/block-validation-process": BlockValidationProcess,
  "/dao-and-mst-chain": DaoAndMstChain,
  "/evm-blockchain": Evm,
  "/build-with-mst": BuildOnMST,
  "/community": Community,
  // "/team-and-partners": TeamAndPartners,
  "/fractional-node": FractionalNode,
  "/contact": ContactUs,
  "/vision": Vision,
  "/ecosystem": EcoSystem,
  "/transparency": Transparency,
  "/aml-policies": AmlPolicy,
  // "/cancellation": Cancellation,
  "/kyc-policies": KycPolicy,
  "/terms": Terms,
  "/privacy": Privacy,
  "/ambassador-programme": Ambassador,
  "/mst-research-program": MstResearchProgram
};

// Use __dirname as usual in CJS modules
app.use(express.static(path.resolve(__dirname, "web"), { index: false }));

async function fetchBlogDataBySlug(slug) {
  try {
    const res = await axios.get(
      `${process.env.REACT_APP_WEB_API_URL}/api/blogs?filters[slug][$eq]=${slug}&populate=*`
    );
    return res.data.data[0] || null;
  } catch (error) {
    console.error("Error fetching blog data:", error);
    return null;
  }
}

async function fetchNewsDataBySlug(slug) {
  try {
    const res = await axios.get(
      `${process.env.REACT_APP_WEB_API_URL}/api/news?filters[slug][$eq]=${slug}&populate=*`
    );
    return res.data.data[0] || null;
  } catch (error) {
    console.error("Error fetching blog data:", error);
    return null;
  }
}

async function renderBlogDetailsPage(req, slug) {
  const initialData = await fetchBlogDataBySlug(slug);
  const fullUrl = `${req.protocol}://${req.get("host")}${req.originalUrl}`;

  const appElement = React.createElement(
    StaticRouter,
    { location: req.url },
    React.createElement(BlogDetails, { initialData, slug, fullUrl })
  );

  const appHtml = ReactDOMServer.renderToString(appElement);
  const helmet = Helmet.renderStatic();

  const indexFile = path.resolve(__dirname, "web", "index.html");
  const html = await fs.readFile(indexFile, "utf-8");

  const finalHtml = html
    .replace(
      "<head>",
      `<head>
      ${helmet.title.toString()}
      ${helmet.meta.toString()}
      ${helmet.link.toString()}`
    )
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  return finalHtml;
}

async function renderNewsDetailsPage(req, slug) {
  const initialData = await fetchNewsDataBySlug(slug);
  const fullUrl = `${req.protocol}://${req.get("host")}${req.originalUrl}`;

  const appElement = React.createElement(
    StaticRouter,
    { location: req.url },
    React.createElement(NewsDetails, { initialData, slug, fullUrl })
  );

  const appHtml = ReactDOMServer.renderToString(appElement);
  const helmet = Helmet.renderStatic();

  const indexFile = path.resolve(__dirname, "web", "index.html");
  const html = await fs.readFile(indexFile, "utf-8");

  const finalHtml = html
    .replace(
      "<head>",
      `<head>
      ${helmet.title.toString()}
      ${helmet.meta.toString()}
      ${helmet.link.toString()}`
    )
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  return finalHtml;
}

async function renderPage(req, slug, Component, fetcher) {
  const initialData = fetcher ? await fetcher(slug) : null;
  const fullUrl = `${req.protocol}://${req.get("host")}${req.originalUrl}`;

  const appElement = React.createElement(
    StaticRouter,
    { location: req.url },
    React.createElement(Component, { initialData, slug, fullUrl })
  );

  const appHtml = ReactDOMServer.renderToString(appElement);
  const helmet = Helmet.renderStatic();

  const indexFile = path.resolve(__dirname, "web", "index.html");
  const html = await fs.readFile(indexFile, "utf-8");

  return html
    .replace(
      "<head>",
      `<head>
        ${helmet.title.toString()}
        ${helmet.meta.toString()}
        ${helmet.link.toString()}`
    )
    .replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>
       <script>window.__INITIAL_DATA__ = ${JSON.stringify(
         initialData
       )};</script>`
    );
}

app.get("/", async (req, res) => {
  try {
    const html = await renderPage(req, null, Home, null);
    res.send(html);
  } catch (err) {
    console.error("SSR error:", err);
    res.status(500).send("Internal server error");
  }
});

app.get("/blog-details/:slug", async (req, res) => {
  const slug = req.params.slug;
  try {
    const html = await renderBlogDetailsPage(req, slug);
    res.send(html);
  } catch (err) {
    console.error("SSR error:", err);
    res.status(500).send("Internal server error");
  }
});

app.get("/news-details/:slug", async (req, res) => {
  const slug = req.params.slug;
  try {
    const html = await renderNewsDetailsPage(req, slug);
    res.send(html);
  } catch (err) {
    console.error("SSR error:", err);
    res.status(500).send("Internal server error");
  }
});

Object.entries(staticRoutes).forEach(([route, Component]) => {
  app.get(route, async (req, res) => {
    try {
      const html = await renderPage(req, null, Component, null);
      res.send(html);
    } catch (err) {
      console.error("SSR error:", err);
      res.status(500).send("Internal server error");
    }
  });
});

app.get("/blogs", async (req, res) => {
  try {
    const html = await renderPage(req, null, Blog, null);
    res.send(html);
  } catch (err) {
    console.error("SSR error:", err);
    res.status(500).send("Internal server error");
  }
});

app.get("/solutions/:slug", async (req, res) => {
  const slug = req.params.slug; // ✅ capture slug
  try {
    const html = await renderPage(req, slug, DynamicComp, null);
    res.send(html);
  } catch (err) {
    console.error("SSR error:", err);
    res.status(500).send("Internal server error");
  }
});

app.get("*", (req, res) => {
  res.sendFile(path.resolve(__dirname, "web", "index.html"));
});

app.listen(PORT, () => {
  console.log(`SSR server running on port: ${PORT}`);
});
