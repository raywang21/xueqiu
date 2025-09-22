import axios from 'axios';

async function getMaotaiROEData() {
    try {
        console.log('开始获取贵州茅台历年ROE数据...');
        
        // 使用新的财务分析接口
        const url = 'https://datacenter-web.eastmoney.com/api/data/v1/get';
        const response = await axios.get(url, {
            params: {
                reportName: 'RPT_DMSK_FN_EARNPOWER',
                columns: 'ALL',
                filter: `(SECURITY_CODE="600519")`,
                pageNumber: 1,
                pageSize: 50,
                sortTypes: -1,
                sortColumns: 'REPORT_DATE',
                source: 'WEB',
                client: 'WEB'
            },
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
                'Accept': 'application/json, text/plain, */*',
                'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
                'Referer': 'https://data.eastmoney.com/',
                'Origin': 'https://data.eastmoney.com'
            }
        });

        // 打印原始响应数据以供调试
        console.log('API响应数据:', JSON.stringify(response.data, null, 2));

        if (response.data && response.data.result && response.data.result.data) {
            const financialData = response.data.result.data;
            console.log('\n=== 贵州茅台(600519) ROE历史数据 ===');
            
            financialData.forEach(item => {
                const year = item.REPORT_DATE ? item.REPORT_DATE.split('-')[0] : '未知';
                console.log(`${year}年：`);
                console.log(`  ROE：${item.ROEJQ?.toFixed(2) || '未知'}%`);  // 净资产收益率
                console.log(`  扣非ROE：${item.ROEJQ_DEDUCED?.toFixed(2) || '未知'}%`);  // 扣非净资产收益率
                console.log(`  总资产收益率：${item.ROA?.toFixed(2) || '未知'}%`);  // 总资产收益率
                console.log(`  销售净利率：${item.SALESRATE?.toFixed(2) || '未知'}%`);  // 销售净利率
                console.log('---------------------------');
            });
            
            console.log('\n数据获取时间:', new Date().toLocaleString());
            console.log('===============================');
        } else {
            console.log('未获取到数据或数据格式不正确');
            console.log('响应数据结构:', JSON.stringify(response.data, null, 2));
        }
        
    } catch (error) {
        console.error('获取数据失败:', error.message);
        if (error.response) {
            console.error('错误状态码:', error.response.status);
            console.error('错误数据:', JSON.stringify(error.response.data, null, 2));
        }
    }
}

getMaotaiROEData();
