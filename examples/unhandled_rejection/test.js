Promise.reject(new Error('rejected outside of any test'))

QUnit.test('example', function (assert) {
  assert.true(true)
})
