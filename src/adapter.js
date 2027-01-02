'use strict'

function createQUnitConfig (karma) { // eslint-disable-line no-unused-vars
  var config = {
    autostart: false
  }

  if (karma.config && karma.config.qunit) {
    for (var key in karma.config.qunit) {
      config[key] = karma.config.qunit[key]
    }
  }

  return config
}

function createQUnitStartFn (tc, runnerPassedIn) { // eslint-disable-line no-unused-vars
  var runner = runnerPassedIn || window.QUnit

  function errorString (error) {
    // Use String() instead of toString() to handle non-object values like undefined or null.
    var resultErrorString = String(error)
    if (resultErrorString.slice(0, 7) === '[object') {
      // Plain object
      // Based on https://es5.github.io/#x15.11.4.4
      return (error.name || 'Error') + (error.message ? ': ' + error.message : '')
    } else {
      return resultErrorString
    }
  }

  function errorStack (error) {
    if (!error || !error.stack) {
      return ''
    }
    // Avoid printing the error message twice in Chrome.
    // Firefox and Safari e.stack starts with frame 0,
    // but V8/Chrome e.stack starts with the stringified error message.
    var frames = error.stack.split('\n')
    var eToString = error.toString()
    if (eToString && eToString.indexOf(frames[0]) !== -1) {
      frames.shift()
    }
    return '\n' + frames.join('\n') + '\n'
  }

  // QUnit 3.0+
  // https://github.com/karma-runner/karma-qunit/issues/203
  // https://qunitjs.com/api/callbacks/QUnit.on/#the-error-event
  runner.on('error', function (error) {
    var msg = errorString(error) + errorStack(error)
    tc.error(msg)
  })

  return function () {
    var FIXTURE_ID = 'qunit-fixture'
    var config = (tc.config && tc.config.qunit) || {}
    var qunitOldTimeout = 13

    if (config.showUI) {
      var ui = document.createElement('div')
      ui.id = 'qunit'
      document.body.appendChild(ui)
    }

    runner.begin(function (args) {
      tc.info({ total: args.totalTests })

      if (typeof document !== 'undefined' && document.getElementById && document.createElement && document.body) {
        // Create a qunit-fixture element to match behaviour of regular qunit runner.
        // The fixture is only created once when the runner begins.
        // Resetting is handled by qunit
        var fixture = document.getElementById(FIXTURE_ID)
        if (!fixture) {
          fixture = document.createElement('div')
          fixture.id = FIXTURE_ID
          document.body.appendChild(fixture)
          if (typeof runner.config.fixture === 'undefined') {
            runner.config.fixture = ''
          }
        }
      }
    })

    runner.done(function () {
      tc.complete({
        coverage: window.__coverage__
      })
    })

    runner.on('testEnd', function (test) {
      var result = {
        description: test.name,
        suite: (test.suiteName && [test.suiteName]) || [],
        success: test.status === 'passed' || test.status === 'skipped' || test.status === 'todo',
        skipped: test.status === 'skipped',
        log: (test.errors || []).map(function (details) {
          var msg = (details.message || 'failed') + '\n'
          // Avoid confusing actual/expected in output for pushFailure() or
          // assert.pushResult() without any actual/expected.
          // This matches upstream QUnit HtmlReporter and TapReporter.
          var hasAny = (details.expected !== undefined || details.actual !== undefined)
          if (hasAny) {
            msg += 'Expected: ' + runner.dump.parse(details.expected) + '\n' + 'Actual: ' + runner.dump.parse(details.actual) + '\n'
          }
          if (details.stack) {
            msg += details.stack + '\n'
          }
          return msg
        }),
        time: test.runtime
      }

      tc.result(result)
    })

    // karma-qunit uses `QUnit.config.autostart = false` internally
    // so window.__karma__.start (points to here) controls QUnit.start
    // and thus naturally waits for any file-loading karma plugins
    // (especially async like AMD/RequireJS).
    //
    // ensure the the option to turn off QUnit autostart is also
    // available to end-users, by letting them set `qunit.autostart: false`
    // in karma.config.js. The end-user may then call QUnit.start() when
    // they are ready.
    //
    // https://github.com/karma-runner/karma-qunit/issues/27
    if (config.autostart !== false) {
      // If config.autostart is undefined (default) or explicitly true,
      // start when Karma is ready. Otherwise, if the user explicitly
      // sets it to false (instead of merely karma-qunit setting it to false),
      // then we step out of the way and let the user call QUnit.start.
      setTimeout(function () {
        runner.start()
      }, qunitOldTimeout)
    }
  }
}
