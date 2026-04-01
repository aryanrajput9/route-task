import React from 'react'

function InvoiceScreen() {
    return (
        <div className="bg-gray-100 min-h-screen p-6">

            <h1 className="text-xl font-semibold mb-4">Invoice</h1>

            <div className="bg-white p-8 rounded-xl shadow">

                {/* Top */}
                <div className="mb-6">
                    <p className="text-gray-700">
                        Hello <span className="font-semibold">Charles Hall</span>,
                    </p>
                    <p className="text-gray-600">
                        This is the receipt for a payment of{" "}
                        <span className="font-semibold">$268.00</span> (USD)
                    </p>
                </div>

                {/* Payment Info */}
                <div className="flex justify-between border-b pb-4 mb-6">
                    <div>
                        <p className="text-gray-500 text-sm">Payment No.</p>
                        <p className="font-semibold">741037024</p>
                    </div>

                    <div className="text-right">
                        <p className="text-gray-500 text-sm">Payment Date</p>
                        <p className="font-semibold">June 2, 2023 - 03:45 pm</p>
                    </div>
                </div>

                {/* Client + Company */}
                <div className="grid grid-cols-2 gap-6 border-b pb-6 mb-6">
                    <div>
                        <p className="text-gray-500 text-sm mb-2">Client</p>
                        <p className="font-semibold">Charles Hall</p>
                        <p className="text-gray-600 text-sm">4183 Forest Avenue</p>
                        <p className="text-gray-600 text-sm">New York City</p>
                        <p className="text-gray-600 text-sm">USA</p>
                        <p className="text-blue-600 text-sm mt-2">
                            chris.wood@gmail.com
                        </p>
                    </div>

                    <div className="text-right">
                        <p className="text-gray-500 text-sm mb-2">Payment To</p>
                        <p className="font-semibold">AdminKit Demo LLC</p>
                        <p className="text-gray-600 text-sm">354 Roy Alley</p>
                        <p className="text-gray-600 text-sm">Denver</p>
                        <p className="text-gray-600 text-sm">USA</p>
                        <p className="text-blue-600 text-sm mt-2">
                            info@adminkit.com
                        </p>
                    </div>
                </div>

                {/* Table */}
                <div className="mb-6">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-gray-500 border-b">
                                <th className="text-left py-2">Description</th>
                                <th className="text-center py-2">Quantity</th>
                                <th className="text-right py-2">Amount</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr className="border-b">
                                <td className="py-2">Theme Customization</td>
                                <td className="text-center">2</td>
                                <td className="text-right">$150.00</td>
                            </tr>

                            <tr className="border-b">
                                <td className="py-2">Monthly Subscription</td>
                                <td className="text-center">3</td>
                                <td className="text-right">$25.00</td>
                            </tr>

                            <tr className="border-b">
                                <td className="py-2">Additional Service</td>
                                <td className="text-center">1</td>
                                <td className="text-right">$100.00</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Total Section */}
                <div className="flex justify-end">
                    <div className="w-64 text-sm space-y-2">

                        <div className="flex justify-between">
                            <span>Subtotal</span>
                            <span>$275.00</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Shipping</span>
                            <span>$8.00</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Discount</span>
                            <span>5%</span>
                        </div>

                        <div className="flex justify-between font-semibold border-t pt-2">
                            <span>Total</span>
                            <span>$268.85</span>
                        </div>

                    </div>
                </div>

                {/* Footer */}
                <div className="text-center mt-6">
                    <p className="text-gray-500 text-sm mb-3">
                        Extra note: Please send all items at the same time.
                    </p>

                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                        Print this receipt
                    </button>
                </div>

            </div>
        </div>
    )
}

export default InvoiceScreen
