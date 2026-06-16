export default defineAppConfig({
  pages: [
    'pages/formula/index',
    'pages/material/index',
    'pages/blending/index',
    'pages/order/index',
    'pages/workspace/index',
    'pages/formula-detail/index',
    'pages/material-detail/index',
    'pages/blending-detail/index',
    'pages/aging-detail/index',
    'pages/order-detail/index',
    'pages/customer-fragrance/index',
    'pages/sales-ledger/index',
    'pages/scent-test/index',
    'pages/activity/index'
  ],
  window: {
    backgroundTextStyle: 'dark',
    navigationBarBackgroundColor: '#8B4513',
    navigationBarTitleText: '妙香坊',
    navigationBarTextStyle: 'white',
    backgroundColor: '#FDF5E6',
    backgroundImage: 'linear-gradient(180deg, #FDF5E6 0%, #FAF0E6 100%)'
  },
  tabBar: {
    color: '#9C8A7A',
    selectedColor: '#8B4513',
    backgroundColor: '#FFFAF0',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/formula/index',
        text: '香方库'
      },
      {
        pagePath: 'pages/material/index',
        text: '原料库'
      },
      {
        pagePath: 'pages/blending/index',
        text: '配香'
      },
      {
        pagePath: 'pages/order/index',
        text: '订单'
      },
      {
        pagePath: 'pages/workspace/index',
        text: '工作台'
      }
    ]
  }
})
