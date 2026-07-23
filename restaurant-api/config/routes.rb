Rails.application.routes.draw do
  namespace :api do
    resources :items, only: :index
    resources :orders, only: :create
  end

  get "up" => "rails/health#show", as: :rails_health_check
end
