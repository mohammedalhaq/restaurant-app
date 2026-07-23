class CreateItems < ActiveRecord::Migration[8.1]
  def change
    create_table :items do |t|
      t.text :description, null: false
      t.string :image_url, null: false
      t.string :name, null: false
      t.decimal :price, precision: 10, scale: 2, null: false

      t.timestamps
    end
  end
end