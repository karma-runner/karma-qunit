# Changelog

## v4.2.6

* fix: Report the first instead of last unhandled rejection before `karma.start()`. [#210](https://github.com/karma-runner/karma-qunit/issues/210)
* fix: Output the actual value when expected value is `undefined`. [#211](https://github.com/karma-runner/karma-qunit/issues/211)
* fix: Fix crash when reporting `null` or `undefined` rejection reason. [#212](https://github.com/karma-runner/karma-qunit/issues/212)

## v4.2.5

* fix: Avoid ES2015 syntax to restore IE11 compat. [#207](https://github.com/karma-runner/karma-qunit/issues/207)

## v4.2.4

* fix: Correctly fail the run after an unhandled rejection on QUnit 3. [#203](https://github.com/karma-runner/karma-qunit/issues/203)
* Raise required QUnit version to 2.17. [#205](https://github.com/karma-runner/karma-qunit/pull/205)

## v4.2.3

* fix: Correctly report `QUnit.test.todo()` as passing. [#111](https://github.com/karma-runner/karma-qunit/issues/111)
* Raise required QUnit version to 2.2. [#200](https://github.com/karma-runner/karma-qunit/pull/200)

## v4.2.2

* Tested with [QUnit 3.0.0](https://qunitjs.com/blog/2026/09/27/qunit-3-0-0/). This plugin continues to support QUnit 2.1.1 or later.

## v4.2.1

* fix: Add support for QUnit 3.

## v4.2.0

* fix: Avoid use of deprecated `QUnit.load()`. [#184](https://github.com/karma-runner/karma-qunit/pull/184)
* Raise required QUnit version to 2.1.1. [#184](https://github.com/karma-runner/karma-qunit/pull/184)

## v4.1.2

* Add support for Karma 6.

## v4.1.1

* fix: Relax qunit peerDependency back down to `^2.0.0`.

## v4.1.0

* Add support for Karma 5. [#139](https://github.com/karma-runner/karma-qunit/pull/139)
* Raise qunit peerDependency to `^2.10.0`.

## v4.0.0

* Remove support for Karma 3, require Karma 4.
* Remove support for Node.js 6, require Node.js 8 or later.
