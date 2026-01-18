    import { describe, test, mock } from 'node:test';
    import { processOrder } from '../app.js';
    import assert from 'node:assert';


describe('Order feature', () => {
    test('that is processss the order correctly', () => {
        const mockedProcessPayment = mock.fn((amount) => {
            console.log('im am mocked');

            return { id: 123, amount }
        });

        const expected = { id: 123, amount: 100 };

        assert.strictEqual(mockedProcessPayment.mock.callCount(), 0);
        const result = processOrder(100, { processPayment: mockedProcessPayment });

        assert.deepEqual(result, expected)
        assert.strictEqual(mockedProcessPayment.mock.callCount(), 1);

        const call = mockedProcessPayment.mock.calls[0];

        assert.deepStrictEqual(call.arguments, [100])
    })
})

