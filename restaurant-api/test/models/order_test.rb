require "test_helper"

class OrderTest < ActiveSupport::TestCase
  test "requires non-negative totals" do
    order = Order.new(
      line_items: [{ "id" => "item-test", "quantity" => 1 }],
      total: -1.00
    )

    assert_not order.valid?
    assert_includes order.errors[:total], "must be greater than or equal to 0"
  end
end
