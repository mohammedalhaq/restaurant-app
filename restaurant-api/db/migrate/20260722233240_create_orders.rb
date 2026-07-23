class CreateOrders < ActiveRecord::Migration[8.1]
  def change
    create_table :orders do |t|
      t.jsonb :line_items, null: false, default: []
      t.decimal :total, precision: 10, scale: 2, null: false

      t.timestamps
    end
  end
end