require("dotenv").config();
const axios = require("axios");
const striptags = require("striptags");

async function main() {
  const {
    data: { data: blogs }
  } = await axios.get(
    `${process.env.REACT_APP_WEB_API_URL}/api/blogs?populate=*&sort=createdAt:desc&pagination[start]=0&pagination[limit]=10000`
  );

  // Build RSS XML
  const rssItems = blogs
    .map((blog) => {
      return `
        <item>
            <title><![CDATA[${blog.metaTitle}]]></title>
            <link>${process.env.REACT_APP_DOMAIN}/blog-details/${
        blog.slug
      }</link>
            <pubDate>${new Date(blog.createdAt).toUTCString()}</pubDate>
            <guid isPermaLink="true">${
              process.env.REACT_APP_DOMAIN
            }/blog-details/${blog.slug}</guid>
            <description><![CDATA[${striptags(blog.description).slice(
              0,
              200
            )}...]]></description>
            <content:encoded><![CDATA[${blog.description}]]></content:encoded>
        </item>
        `;
    })
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
        <rss 
            version="2.0" 
            xmlns:content="http://purl.org/rss/1.0/modules/content/"
            xmlns:dc="http://purl.org/dc/elements/1.1/"
            xmlns:atom="http://www.w3.org/2005/Atom"
            xmlns:sy="http://purl.org/rss/1.0/modules/syndication/"
            xmlns:georss="http://www.georss.org/georss" 
            xmlns:geo="http://www.w3.org/2003/01/geo/wgs84_pos#" 
            xmlns:media="http://search.yahoo.com/mrss/"
        >
          <channel>
            <title>MST Blockchain Blogs</title>
            <link>${process.env.REACT_APP_DOMAIN}/blog</link>
            <description>Latest blogs from MST Blockchain</description>
            <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
            <sy:updatePeriod>hourly</sy:updatePeriod>
	        <sy:updateFrequency>1</sy:updateFrequency>
            ${rssItems}
          </channel>
        </rss>`;
}

main().catch(console.error);
