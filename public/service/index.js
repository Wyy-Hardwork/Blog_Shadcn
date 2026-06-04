import express from "express";
import axios from "axios";
import fs from "fs";

const app = express();
app.use(express.json());
const port = 3000;

// 图片请求头
const headers = {
  Referer: "https://pixiviz.xyz/",
  "User-Agent":
    "Mozilla/ 5.0(Macintosh; Intel Mac OS X 10_15_7) AppleWebKit / 537.36(KHTML, like Gecko) Chrome / 122.0.0.0 Safari / 537.36",
  Origin: "https://pixiviz.xyz",
};
// 小说请求头
const novelHeaders = {
  Referer: "https://www.bilinovel.com/top/monthvisit/1.html",
  "User-Agent":
    "Mozilla/5.0 (Windows NT 5.1) AppleWebKit/535.11 (KHTML, like Gecko) Chrome/17.0.963.84 Safari/535.11 SE 2.X MetaSr 1.0",
  Origin: "https://www.bilinovel.com",
};
// 小说内容请求头
const novelPageHeaders = {
  Host: "www.bilinovel.com",
  Referer: "https://www.bilinovel.com", // 修改为目标服务器的Referer
  Priority: "u=0, i",
  authority: "www.bilinovel.com", // 修改为目标服务器的authority
  Accept:
    "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
  "Accept-Encoding": "gzip, deflate, br, zstd",
  "Accept-Language": "zh-CN,zh;q=0.9",
  "Cache-Control": "no-cache",
  Cookie:
    "Hm_lvt_ef8d5b3eafdfe7d1bbf72e3f450ad2ed=1715754613; __gads=ID=797ea7ba8a145c25:T=1716368961:RT=1716430977:S=ALNI_MZSchsm2dGaINGfKww1v63iHByxig; __gpi=UID=00000e27d7a4890b:T=1716368961:RT=1716430977:S=ALNI_Mb81b3Bj7Jz3xBE89OVWxCouZ8vvA; __eoi=ID=842b304940fea44b:T=1716368961:RT=1716430977:S=AA-AfjaeJgFe3A6feVAqU5aMUlKj; jieqiRecentRead=4112.234851.0.1.1716430998.0; cf_clearance=SUm4LroVRSdiXv_0G_bn5HnwTnWceZsd6VOkTIlFpIA-1717380673-1.0.1.1-Y7Sl9jWiNWYkvYlv2quFJI3HLPMF6Fywg2nBXK8OGvrVlaDHCyg5j84A7VdYCqx6tLHxzu3MCzEE1sx6ir8vuw; jieqiVisitId=article_articleviews%3D4134%7C4129; Hm_lpvt_ef8d5b3eafdfe7d1bbf72e3f450ad2ed=1717380682",
  Pragma: "no-cache",
  "Sec-Ch-Ua":
    '"Google Chrome";v="125", "Chromium";v="125", "Not.A/Brand";v="24"',
  "Sec-Ch-Ua-Mobile": "?0",
  "Sec-Ch-Ua-Platform": '"macOS"',
  "Sec-Fetch-Dest": "document",
  "Sec-Fetch-Mode": "navigate",
  "Sec-Fetch-Site": "same-origin",
  "Sec-Fetch-User": "?1",
  "Upgrade-Insecure-Requests": "1",
  "User-Agent":
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
};
// 图片请求使用axiosInstance附带请求头
const axiosInstance = axios.create({
  headers,
});
// 小说封面请求使用axiosNovel附带请求头
const axiosNovel = axios.create({
  novelHeaders,
});

const axiosPage = axios.create({
  novelPageHeaders,
});

//图片下载接口，前端用
app.post("/pic/picUpdate", async (req, res) => {
  console.log("请求参数", req.body);
  const value = req.body; //时间，页数，并发量(一般一页几个并发就是多少，看了下基本上是20左右)
  let ex;
  ex = await getPicPage(value.time, value.page);
  res.json(ex);

  //下载
  if (value.isNotTurnPage) {
    //根据布尔值决定是翻页还是下载
    fs.readFile("file.txt", "utf8", (err, data) => {
      if (err) {
        console.error("读取文件时出错:", err);
        return;
      }
      // 解析文件中的数字
      let number = parseInt(data);
      let endCount;
      for (let i = 0; i < value.count; i++) {
        if (value.count !== 1) {
          // 这个是防止第一张图片下载,以及改变txt数字
          downImg(ex.illusts?.[i]?.image_urls.large, number + i + 1);
          endCount = number + i + 1;
        } else {
          return;
        }
      }
      fs.writeFile("file.txt", endCount.toString(), "utf8", (err) => {
        if (err) {
          console.error("写入文件时出错:", err);
          return;
        }
      });
    });
  }
  // console.log(ex);
});

// pixvz 相关
//获取图片页面信息url，需要传入时间以及页数。后续传给下载函数downImg
async function getPicPage(time, page) {
  let result = await axiosInstance.get(
    `https://pixiviz-api-rn.pwp.link/v1/illust/rank?mode=month&date=${time}&page=${page}`
  );
  return result.data;
}
//图片下载，传入url以及下载文件名后缀（图一乐接口）
async function downImg(url, i) {
  if (url) {
    const localPath = `../novelImg/${i}.jpg`;
    console.log("展示url", url);
    const replacedUrl = url.replace(
      "https://i.pximg.net",
      "https://pixiv-image.pwp.link"
    );
    let result = await axiosInstance({
      url: replacedUrl,
      method: "GET",
      responseType: "stream", // 设置响应类型为流
    });
    // console.log('图片下载结果', result);
    if (result) {
      console.log("下载成功");
      result.data.pipe(fs.createWriteStream(localPath));
    } else {
      console.log("失败");
    }
  } else {
    return;
  }
}

// 小说相关
//小说封面下载
app.post("/nov/imgUpdate", async (req, res) => {
  const value = req.body;
  console.log(value);
  let executeArr = [[]]; //执行队列任务
  const limit = value.sameTime - 1;
  let count = 0; //正在执行
  let timeCount = 0; //轮次

  for (let i = value.start; i <= value.end; i++) {
    const item = Promise.resolve(downNovelImg(i));
    const rounds = timeCount;
    if (!Array.isArray(executeArr[rounds])) {
      executeArr[rounds] = []; // 确保子数组存在
    }
    if (limit === 0) {
      //并发为1
      downNovelImg(i).then((result) => {
        result.data.pipe(fs.createWriteStream(`../novelImg/${i}.jpg`));
      });
    } else if (count <= limit) {
      executeArr[rounds].push(item);
      count++;
    } else {
      setTimeout(async () => {
        let value = await Promise.all(executeArr[rounds]);
        for (const [index, item] of value.entries()) {
          await item.data.pipe(
            fs.createWriteStream(`../www/novelImg/${i - index - 1}.jpg`)
          );
        }
      }, value.timeGap * timeCount);
      timeCount++;
      count = 0; //清空计数器
    }
  }

  // 处理最后一轮
  if (executeArr[timeCount].length > 0) {
    let values = await Promise.all(executeArr[timeCount]);
    for (const [index, item] of values.entries()) {
      await item.data.pipe(
        fs.createWriteStream(`../novelImg/${value.end - index - 1}.jpg`)
      );
    }
  }
  res.send({ success: "done" });
});

// 封面下载函数
function downNovelImg(i) {
  // const localPath = `./novel/${i}.jpg`;
  const kNumber = Math.floor(i / 1000); //链接有一个以千计数的单位
  return Promise.resolve(
    axiosNovel({
      url: `https://www.bilinovel.com/files/article/image/${kNumber}/${i}/${i}s.jpg`,
      method: "GET",
      responseType: "stream", // 设置响应类型为流
      headers: {
        Referer: "https://www.bilinovel.com/top/monthvisit/1.html",
        Origin: "https://www.bilinovel.com",
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",

        Cookie:
          "night=0; cf_clearance=F_.fG4.Vur2cU00VYxb_o7VYQUZ8ibcn98OkHI3seRQ-1722417495-1.0.1.1-IifSehhe2tiMJdUfV0zGLXbxfjRS1BE63KeCzwHOVsHCmbD0RX2QcmMGwHqtL7alBmuLP_3fIj1WTq7wae4rRA",
      },
    })
  );
}
const indexPath = "./index.js"; // 根据实际文件路径修改

// Endpoint to update the count in index.js synchronously
// app.post('/pic/countUpdate',(req, res) => {
//     const value = req.body;
//     let number = value.number;

//     if (number) {
//         try {
//             // 1. 读取文件内容
//             let data = fs.readFileSync(indexPath, 'utf8');

//             // 2. 使用正则表达式匹配数字
//             const regex = /number:\s*(\d+)/;
//             const match = data.match(regex);

//             if (!match) {
//                 console.error('找不到匹配的数字');
//                 res.status(500).send('找不到匹配的数字');
//                 return;
//             }

//             if(number){
//                 const newNumber = number; // 根据需要修改数字的逻辑
//                 const newData = data.replace(regex, `number: ${newNumber}`);

//             // 4. 更新index文件
//             fs.writeFileSync(indexPath, newData, 'utf8');

//             console.log('数字已成功更新为:', newNumber);
//             res.send('数字已成功更新为: ' + newNumber);
//             }

//             // 3. 替换原始数字为新数字

//         } catch (err) {
//             console.error('写入文件错误:', err);
//             res.status(500).send('写入文件错误');
//         }
//     } else {
//         res.status(400).send('Number is required');
//     }
// });

// Endpoint to retrieve the count from file.txt synchronously
app.get("/pic/countUpdate", async (req, res) => {
  try {
    const data = fs.readFileSync(
      "C:/wwwroot/127.0.0.1/www/service/file.txt",
      "utf8"
    );
    const number = parseInt(data);

    console.log("Successfully read data:", number);
    if (number) {
      res.send({ number });
    }
  } catch (error) {
    console.error("Error reading file:", error);
    res.status(500).send("Error reading file");
  }
});

function getNumber() {
  const data = fs.readFileSync(
    "C:/wwwroot/127.0.0.1/www/service/file.txt",
    "utf8"
  );
  const number = parseInt(data);
  console.log("获取上限成功:", number);
  return number;
}

app.get("/picCount", async (req, res) => {
  res.setHeader("Cache-Control", "no-cache");
  if (req) {
    res.send({ number: getNumber() });
  }
});

app.post("/read/detail", async (req, res) => {
  console.log(req);
  let result = await axiosPage.post(`https://www.linovelib.com${req.body.url}`);
  console.log(result);
  // res.send(result)
});

let currentId = 1;
let TOTAL_IMAGES = 9997;

setInterval(() => {
  currentId = Math.floor(Math.random() * TOTAL_IMAGES) + 1;
}, 2000); // 5 秒换一次

app.get("/randomPic", async (req, res) => {
  const imageUrl = `http://47.102.129.187//minImg/${currentId}.jpg`;

  const response = await axios.get(imageUrl, { responseType: "arraybuffer" });
  res.setHeader("Content-Type", response.headers["content-type"]);
  res.send(response.data);
});

// cheerio获取小说列表
// 启动服务器
app.listen(port, () => {
  console.log(`Link start from ${port} 你们好`);
});
