# frozen_string_literal: true

module RunApi
  module MiniMaxH3
    module Resources
      # MiniMax H3 edit-image resource.
      # Edit an image with a text prompt and source images.
      class EditImage
        include RunApi::Core::ResourceHelpers

        ENDPOINT = "/api/v1/minimax_h3/edit_image"

        RESPONSE_CLASS = Types::ImageTaskResponse
        COMPLETED_RESPONSE_CLASS = Types::CompletedImageTaskResponse

        def initialize(http)
          @http = http
        end

        # Generate a edit-image task and wait until complete.
        #
        # @param params [Hash] edit-image parameters
        # @return [RunApi::MiniMaxH3::Types::CompletedImageTaskResponse] completed task with images
        def run(options: nil, **params)
          task = create(options: options, **params)
          poll_until_complete { get(task.id, options: options) }
        end

        # Create a edit-image task.
        #
        # @param params [Hash] edit-image parameters
        # @return [RunApi::MiniMaxH3::Types::ImageTaskResponse] task creation result with id
        def create(options: nil, **params)
          params = compact_params(params)
          request(:post, ENDPOINT, body: params, options: options)
        end

        # Get edit-image task status by task ID.
        #
        # @param id [String] task ID
        # @return [RunApi::MiniMaxH3::Types::ImageTaskResponse] current task status
        def get(id, options: nil)
          request(:get, "#{ENDPOINT}/#{id}", options: options)
        end
      end
    end
  end
end
