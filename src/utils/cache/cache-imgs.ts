// 使用 Cache API 缓存图片的核心是：
// 打开缓存：caches.open(name)
// 存入图片：cache.put(request, response) 或 cache.add(url)
// 读取图片：caches.match(request)

import { deleteRecord, getAllRecordsSorted, recordCacheTime } from "./idb";

const IMAGE_CACHE_NAME = "image-cache-v1";

export const cacheImage = async (url: string) => {
  const cache = await caches.open(IMAGE_CACHE_NAME);

  // 检查是否已缓存
  const cached = await cache.match(url);
  if (cached) {
    console.log("cache: cached - ", url);
    recordCacheTime(url);
    return cached;
  }

  // 未缓存, 立即下载
  const resp = await fetch(url);
  // 只缓存成功的响应
  if (resp.ok) {
    cache.put(url, resp.clone()).then(() => {
      recordCacheTime(url);
    });
  }

  return resp;
};

export const loadImageWithCache = async (imgEle: HTMLImageElement) => {
  const url = imgEle.dataset.src;
  if (!url) {
    return;
  }

  const resp = await cacheImage(url);
  const blob = await resp.blob();
  imgEle.src = URL.createObjectURL(blob);
};

const defaultMaxSize = 50 * 1024 * 1024; // 50MB
// const defaultMaxSize = 500000
export const cleanOldCache = async (maxSize: number = defaultMaxSize) => {
  const cache = await caches.open(IMAGE_CACHE_NAME);
  const requests = await cache.keys();

  let totalSize = 0;
  const items: { [key: string]: any } = {};

  // 统计每个缓存项的大小和时间
  for (const req of requests) {
    const response = await cache.match(req);
    const blob = await response?.blob();

    items[req.url] = {
      req,
      size: blob?.size,
      url: req.url,
    };

    totalSize += blob?.size ?? 0;
  }

  // 超出限制, 当接近阈值时，按“最近最少使用”（LRU）规则批量删除低价值资源
  if (totalSize > maxSize) {
    console.log(
      `cache: exceeds maximum size - ${(totalSize / 1024 / 1024).toFixed(2)} MB`,
    );
    const records = await getAllRecordsSorted();

    let cleaned = 0;
    for (const record of records) {
      if (totalSize - cleaned < maxSize) {
        break;
      }

      const item = items[record.url];
      if (!item) {
        await deleteRecord(record.url);
        continue;
      }

      await cache.delete(item.url);
      await deleteRecord(item.url);
      cleaned += item.size ?? 0;
      console.log(`cache: clean cache - ${item.url}`);
    }
  }
};
