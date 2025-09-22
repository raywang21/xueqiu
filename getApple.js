import axios from 'axios';

async function getAppleData() {
    try {
        console.log('开始获取苹果公司数据...');
        
        // 使用API获取数据
        const url = 'https://qt.gtimg.cn/q=usAAPL';
        const response = await axios.get(url, {
            responseType: 'arraybuffer',
            transformResponse: [data => {
                // 使用 GBK 解码
                const decoder = new TextDecoder('gbk');
                return decoder.decode(data);
            }]
        });
        let data = response.data;
        // 清理数据中的换行符
        data = data.replace(/\n/g, '');
        console.log('API响应数据:', data);

        if (!data) {
            throw new Error('未获取到数据');
        }

        // 解析返回的数据
        const stockData = data.split('=')[1].replace(/"/g, '').split('~');

        /* 数据项索引完整说明：
           [1]: 股票名称
           [2]: 股票代码
           [3]: 当前股价
           [4]: 昨收价
           [5]: 开盘价
           [6]: 成交量
           [30]: 更新时间
           [31]: 涨跌
           [32]: 涨跌%
           [33]: 今日最高
           [34]: 今日最低
           [37]: 成交额
           [39]: 市盈率（静态）
           [47]: 振幅
           [48]: 52周最高
           [49]: 52周最低
           [45]: 总市值
           [46]: 英文名称
           [47]: 振幅
           [48]: 52周最高
           [49]: 52周最低
           [51]: 量比
           [57]: 市盈率（动态）
           [58]: 每股净资产
           [60]: 每股收益
        */
        
        console.log('\n=== 苹果公司(AAPL.US) 实时数据 ===');
        console.log('--- 基本信息 ---');
        console.log(`股票名称: ${stockData[1]}`);
        console.log(`股票代码: ${stockData[2]}`);
        console.log(`更新时间: ${stockData[30]}`);
        
        console.log('\n--- 价格信息 ---');
        console.log(`当前股价: ${stockData[3]} 美元`);
        console.log(`涨跌: ${stockData[31]} 美元`);
        console.log(`涨跌幅: ${stockData[32]}%`);
        console.log(`昨收价: ${stockData[4]} 美元`);
        console.log(`开盘价: ${stockData[5]} 美元`);
        console.log(`今日最高: ${stockData[33]} 美元`);
        console.log(`今日最低: ${stockData[34]} 美元`);
        console.log(`52周最高: ${stockData[48]} 美元`);
        console.log(`52周最低: ${stockData[49]} 美元`);
        
        console.log('\n--- 交易数据 ---');
        // 处理成交量显示，超过1万的显示为万股
        const volume = Number(stockData[6]);
        console.log(`成交量: ${volume > 10000 ? (volume / 10000).toFixed(2) + '万' : volume} 股`);
        console.log(`成交额: ${(Number(stockData[37]) / 100000000).toFixed(2)} 亿美元`);
        console.log(`振幅: ${stockData[47]}%`);
        console.log(`量比: ${stockData[51]}`);
        
        console.log('\n--- 财务指标 ---');
        console.log(`市盈率(静态): ${stockData[39]}`);
        console.log(`市盈率(动态): ${stockData[57]}`);
        console.log(`每股净资产: ${stockData[58]} 美元`);
        console.log(`每股收益: ${stockData[60]} 美元`);
        // 总股本和总市值需要除以100，因为API返回的值需要换算
        console.log(`总股本: ${(Number(stockData[44]) / 100).toFixed(2)} 亿股`);
        console.log(`总市值: ${(Number(stockData[45]) / 100).toFixed(2)} 亿美元`);
        console.log(`英文名称: ${stockData[46]}`);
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

getAppleData();
