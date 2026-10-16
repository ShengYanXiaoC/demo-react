// 红灯3秒黄灯2秒绿灯1秒，无限循环
// async/await + Promise 封装 sleep(setTimeout)

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function trafficLight() {
    while (true) {
        console.log('red');
        await sleep(3000);
        console.log('yellow');
        await sleep(2000);
        console.log('green');
        await sleep(1000);
    }
}

trafficLight();