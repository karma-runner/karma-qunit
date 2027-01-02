Promise.reject(new Error('Outside of any test'))
Promise.reject(new Error('Another one'))

QUnit.test('example', function (assert) {
  assert.true(true)
})
