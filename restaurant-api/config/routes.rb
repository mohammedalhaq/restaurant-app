Rails.application.routes.draw do
  namespace :api do
    resources :items, only: :index
  end

  get "up" => "rails/health#show", as: :rails_health_check
end
