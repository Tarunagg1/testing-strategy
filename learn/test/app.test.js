import { farewell, greet } from '../app.js';
import { test, describe } from 'node:test';
import assert from 'node:assert';
// import { assert } from 'node:console';

describe('greet function tests', () => {
    test('greet returns the correct greeting', () => {
        const result = greet('Alice');
        assert.strictEqual(result, "Hello, Alice!")
    })

    test('farewell returns the correct farewell', () => {
        const result = farewell('Bob');
        assert.strictEqual(result, "Goodbye, Bob!")
    })

})


