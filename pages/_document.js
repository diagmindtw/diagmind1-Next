import Document, { Html, Head, Main, NextScript } from 'next/document'
class CustomDocument extends Document {
  render() {
    return (
      <Html>
        <Head>
          <meta charSet="utf-8"></meta>
          <meta property="twitter:card" content="summary_large_image"></meta>
          <style
            dangerouslySetInnerHTML={{
              __html:
                'html {  line-height: 1.15;}body {  margin: 0;}* {  box-sizing: border-box;  border-width: 0;  border-style: solid;  -webkit-font-smoothing: antialiased;}p,li,ul,pre,div,h1,h2,h3,h4,h5,h6,figure,blockquote,figcaption {  margin: 0;  padding: 0;}button {  background-color: transparent;}button,input,optgroup,select,textarea {  font-family: inherit;  font-size: 100%;  line-height: 1.15;  margin: 0;}button,select {  text-transform: none;}button,[type="button"],[type="reset"],[type="submit"] {  -webkit-appearance: button;  color: inherit;}button::-moz-focus-inner,[type="button"]::-moz-focus-inner,[type="reset"]::-moz-focus-inner,[type="submit"]::-moz-focus-inner {  border-style: none;  padding: 0;}button:-moz-focus,[type="button"]:-moz-focus,[type="reset"]:-moz-focus,[type="submit"]:-moz-focus {  outline: 1px dotted ButtonText;}a {  color: inherit;  text-decoration: inherit;}pre {  white-space: normal;}input {  padding: 2px 4px;}img {  display: block;}details {  display: block;  margin: 0;  padding: 0;}summary::-webkit-details-marker {  display: none;}[data-thq="accordion"] [data-thq="accordion-content"] {  max-height: 0;  overflow: hidden;  transition: max-height 0.3s ease-in-out;  padding: 0;}[data-thq="accordion"] details[data-thq="accordion-trigger"][open] + [data-thq="accordion-content"] {  max-height: 1000vh;}details[data-thq="accordion-trigger"][open] summary [data-thq="accordion-icon"] {  transform: rotate(180deg);}html { scroll-behavior: smooth  }',
            }}
            data-tag="reset-style-sheet"
          ></style>
          <style
            dangerouslySetInnerHTML={{
              __html:
                '\n  html {\n    font-family: Inter;\n    font-size: 16px;\n  }\n\n  body {\n    font-weight: 400;\n    font-style:normal;\n    text-decoration: none;\n    text-transform: none;\n    letter-spacing: normal;\n    line-height: 1.15;\n    color: var(--dl-color-theme-neutral-dark);\n    background: var(--dl-color-theme-neutral-light);\n    \n    fill: var(--dl-color-theme-neutral-dark);\n  }\n\n  \n\n  ',
            }}
            data-tag="default-style-sheet"
          ></style>
          <link
            rel="stylesheet"
            href="https://unpkg.com/animate.css@4.1.1/animate.css"
          ></link>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&amp;display=swap"
            data-tag="font"
          ></link>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&amp;display=swap"
            data-tag="font"
          ></link>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&amp;display=swap"
            data-tag="font"
          ></link>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&amp;display=swap"
            data-tag="font"
          ></link>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&amp;display=swap"
            data-tag="font"
          ></link>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&amp;display=swap"
            data-tag="font"
          ></link>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Noto+Sans:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&amp;display=swap"
            data-tag="font"
          ></link>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&amp;display=swap"
            data-tag="font"
          ></link>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&amp;display=swap"
            data-tag="font"
          ></link>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=STIX+Two+Text:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&amp;display=swap"
            data-tag="font"
          ></link>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&amp;display=swap"
            data-tag="font"
          ></link>
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&amp;display=swap"
            data-tag="font"
          ></link>
          <link
            rel="stylesheet"
            href="https://unpkg.com/@teleporthq/teleport-custom-scripts/dist/style.css"
          ></link>
          <noscript
            dangerouslySetInnerHTML={{
              __html:
                '</noscript><!--This is the head section-->\n<!-- <style> ... </style> -->\n<script src="//s3-ap-northeast-1.amazonaws.com/justfont-user-script/jf-65691.js"></script>\n<script src="https://kit.fontawesome.com/13926e41d8.js" crossorigin="anonymous"></script>\n<script src="https://kit.fontawesome.com/7042399e68.js" crossorigin="anonymous"></script>\n<script src="https://kit.fontawesome.com/65b47a30d3.js" crossorigin="anonymous"></script>\n<script src="https://kit.fontawesome.com/8cf007fb22.js" crossorigin="anonymous"></script><noscript>',
            }}
          ></noscript>
        </Head>
        <body>
          <Main></Main>
          <NextScript></NextScript>
          <script
            type="text/javascript"
            src="https://www.googletagmanager.com/gtag/js?id=G-8M3HYJ2SJK"
            async
          ></script>
          <script
            type="text/javascript"
            dangerouslySetInnerHTML={{
              __html:
                "window.dataLayer = window.dataLayer || [];\n        function gtag(){dataLayer.push(arguments);}\n        gtag('js', new Date());\n        gtag('config', 'G-8M3HYJ2SJK');",
            }}
          ></script>
          <div
            dangerouslySetInnerHTML={{
              __html:
                '<!-- Your body code here -->\n<!-- <script type="text/javascript"> ... </script> -->\n<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11.22.2/dist/sweetalert2.all.min.js"></script>\n<link href="https://cdn.jsdelivr.net/npm/sweetalert2@11.22.2/dist/sweetalert2.min.css" rel="stylesheet">\n<script type="text/javascript">\n\n//func. area\nfunction replaceCalcWithPxMAIN(cssText,newWidthWithPx) {\n  return cssText.replace(/calc\\(100vw\\s*-\\s*2rem\\)/g, newWidthWithPx);\n}\n\ndocument.querySelectorAll(".business-logic-onclick-toc").forEach(function(elem) {\n  elem.addEventListener("click", function() {\n        var iframeid4scroll = "";\n        if (\n            document.body.hasAttribute("iframe-id") && \n            document.body.getAttribute("iframe-id").trim() !== ""\n        ) {\n            console.log("iframe-id exists and is not empty:", document.body.getAttribute("iframe-id"));\n            iframeid4scroll=document.body.getAttribute("iframe-id").trim();\n        } else {\n            console.log("iframe-id is missing or empty.");\n        }\n\n    console.log("business-logic-onclick-toc clicked!");\n    Swal.fire({\n  title: false,\n  showConfirmButton: false,\n  width: \'95vw\',\n  padding: \'0\',\n  background: \'transparent\',\n  customClass: {\n    popup: \'fullscreen-swal\'\n  },\n  html: `\n    <div style="position: fixed; top: 10px; right: 10px; z-index: 10000;">\n      <button id="shutdownToc" onclick="Swal.close()" style="padding: 8px 12px; font-size: 16px; cursor: pointer;"><i class="fa-sharp-duotone fa-solid fa-circle-xmark"></i></button>\n    </div>\n    <iframe \n      src="https://diagmindtw.com/apis/toc/?fuckoffcfcachestatus=48#${iframeid4scroll}" \n      frameborder="0" \n      style="width:90vw; height:90vh; border:none;">\n    </iframe>\n  `\n});\n  });\n});\nwindow.addEventListener("message", async function(event) {\n    if (typeof event.data === "string") {\n        document.body.setAttribute("iframe-id", event.data);\n        try {\n            const base64Path = "ZGlzdFxwYWdlcw";\n            const filename = `${event.data}.html`;\n            const base64Filename = btoa(filename).replace(/\\+/g, \'-\').replace(/\\//g, \'_\').replace(/=+$/, \'\'); // URL-safe Base64\n\n            const findUrl = `https://diagmindtw.com/sql_read_api/persist.php?findFileUrlSafe&path=${base64Path}&filename=${base64Filename}&fuckoffcfcachestatus=${Date.now()}`;\n\n            // Fetch the file hash\n            const findResponse = await fetch(findUrl);\n            const findResult = await findResponse.json();\n\n            if (findResult.file_hash) {\n                const getFileUrl = `https://diagmindtw.com/sql_read_api/persist.php?getFile=${findResult.file_hash}&fuckoffcfcachestatus=${Date.now()}`;\n\n                // Fetch the actual HTML content\n                const fileResponse = await fetch(getFileUrl);\n                const fileHtml = await fileResponse.text();\n\n                // Create a DOM parser to extract <body> contents\n                const parser = new DOMParser();\n                const doc = parser.parseFromString(fileHtml, "text/html");\n                const bodyContent = doc.body.innerHTML;\n\n                // Get the <title> text\n                const pageTitle = doc.querySelector("title")?.textContent || "(No title found)";\n                console.log(pageTitle); // logs the head title\n                document.getElementsByClassName("business-logic-main-topic")[0].textContent=pageTitle;\n\n                // Replace innerHTML of the target DOM element\n                const target = document.querySelector(".business-logic-main-html");\n                if (target) {\n                    target.innerHTML = bodyContent;\n\n                    const style_BLMH = getComputedStyle(target);\n                    const paddingLeft = parseFloat(style_BLMH.paddingLeft);\n                    const paddingRight = parseFloat(style_BLMH.paddingRight);\n                    const contentWidth = target.clientWidth - paddingLeft - paddingRight;\n                    console.log(contentWidth + "px");\n\n                // 抓取第一個 <style> 元素\n                const firstStyle = doc.querySelector("style");\n                if (firstStyle) {\n                    const cssText = firstStyle.textContent;\n                    const processedCss = replaceCalcWithPxMAIN(cssText, contentWidth+ "px");\n                    // 建立新的 style 標籤\n                    const styleEl = document.createElement("style");\n                    styleEl.textContent = processedCss;\n                    // 附加到 head\n                    document.head.appendChild(styleEl);\n                }else{\n                console.log("擷取內部CSS錯誤");\n                }\n\n                } else {\n                    console.warn("Target element not found: .business-logic-main-html");\n                }\n            } else {\n                console.error("No file_hash found in response");\n            }\n        } catch (err) {\n            console.error("Error handling message event:", err);\n        }\n        _jf.flush();\n        document.getElementById("shutdownToc").click();\n    }\n});\n</script>',
            }}
          ></div>
        </body>
      </Html>
    )
  }
}
export default CustomDocument
