import axios from 'axios';

async function getTencentData() {
    try {
        console.log('开始获取腾讯控股数据...');
        
        // 使用腾讯股票API获取数据
        const url = 'https://qt.gtimg.cn/q=hk00700';
        const response = await axios.get(url);
        const data = response.data;
        console.log('API响应数据:', data);

        if (!data) {
            throw new Error('未获取到数据');
        }

        // 解析返回的数据
        const stockData = data.split('=')[1].replace(/"/g, '').split('~');

        /* 数据项索引说明：
           [0]: 100 - 数据起始标记
           [1]: 公司名称（中文）
           [2]: 股票代码
           [3]: 当前股价
           [4]: 昨日收盘价
           [5]: 今日开盘价
           [30]: 交易时间
           [31]: 涨跌
           [32]: 涨跌%
           [33]: 今日最高
           [34]: 今日最低
           [37]: 成交金额（元）
           [38]: 不明
           [39]: 市盈率（静）
           [44,45]: 涉及到市值等数据
           [46]: TENCENT - 公司名称（英文）
           [47]: 振幅
           [48]: 52周最高价
           [49]: 52周最低价
           [57]: 市盈率（动）
           [58,59]: 股息相关数据
           [69,70]: 总股本
           [71]: ROE
           [73]: 均价
           [75]: 交易币种
        */
        
        console.log('\n=== 腾讯控股(00700.HK) 原始数据及含义 ===');
        console.log(`当前股价 [3]: ${stockData[3]} 港元`);
        console.log(`昨日收盘 [4]: ${stockData[4]} 港元`);
        console.log(`今日开盘 [5]: ${stockData[5]} 港元`);
        console.log(`今日最高 [33]: ${stockData[33]} 港元`);
        console.log(`今日最低 [34]: ${stockData[34]} 港元`);
        console.log(`涨跌幅 [32]: ${stockData[32]}%`);
        console.log(`成交额 [37]: ${stockData[37]}`);
        console.log(`市盈率(静态) [39]: ${stockData[39]}`);
        console.log(`市盈率(动态) [57]: ${stockData[57]}`);
        console.log(`52周最高 [48]: ${stockData[48]}`);
        console.log(`52周最低 [49]: ${stockData[49]}`);
        console.log(`ROE [71]: ${stockData[71]}%`);
        console.log(`总股本 [69]: ${stockData[69]}`);
        console.log('数据来源：腾讯财经实时行情');
        console.log('\n数据获取时间:', new Date().toLocaleString());
        console.log('===============================');
        
    } catch (error) {
        console.error('获取数据失败:', error.message);
        if (error.response) {
            console.error('错误状态码:', error.response.status);
            console.error('错误数据:', JSON.stringify(error.response.data, null, 2));
        }
    }
}

getTencentData();
