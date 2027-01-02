QUnit.test('example', function (assert) {
  assert.true(false, 'some message')
})

QUnit.test('it works', function (assert) {
  assert.expect(1)
  assert.strictEqual(1 + 1, 2)
})

QUnit.test('values [omit]', function (assert) {
  assert.customBoom = function () {
    assert.pushResult({
      result: false,
      message: 'boom'
    })
  }
  assert.customBoom()
})

QUnit.test('values [zero]', function (assert) {
  assert.strictEqual(42, 0)
})

// https://github.com/karma-runner/karma-qunit/issues/211
QUnit.test('values [undefined]', function (assert) {
  assert.strictEqual(42, undefined)
})
