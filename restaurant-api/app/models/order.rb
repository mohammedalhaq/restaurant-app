class Order < ApplicationRecord
  validates :line_items, presence: true
  validates :total,
            presence: true,
            numericality: { greater_than_or_equal_to: 0 }
end
