describe('Xueqiu Access', {
  testIsolation: false
}, () => {
  beforeEach(() => {
    // 保持session
    cy.session('xueqiu-session', () => {
      cy.visit('https://xueqiu.com')
    })
  })

  it('passes', () => {
    cy.visit('https://xueqiu.com')
  })
})
