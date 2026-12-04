# Help Center capture only (hellotext/help, connect-whatsapp 2026-12-04). This file lives in a
# throwaway capture worktree and is never committed.
#
# The WhatsApp wizard's connect, templates and phone-number steps talk to Meta's Graph API. With
# HELP_CAPTURE_META_STUB=1 in development, those calls answer with fictional demonstration data
# instead, so the real views render without a real WhatsApp Business Account:
# - WhatsApp::Client#get answers the phone-number and template lists. Any other Graph read raises,
#   so nothing silently reaches Meta.
# - WhatsApp::Integration#integrate stands in for Meta's embedded signup and returns the demo
#   profile that the capture fixture created, as a successful connection.
module HelpCaptureMetaStub
  WABA_ID = '100000000000001'

  PHONE_NUMBERS = [
    {
      id: '200000000000001', verified_name: 'Café Norte', display_phone_number: '+1 555-010-0123',
      status: 'CONNECTED', quality_score: { score: 'GREEN' }, whatsapp_business_manager_messaging_limit: 'TIER_1K',
    },
    {
      id: '200000000000002', verified_name: 'Café Norte Delivery', display_phone_number: '+1 555-010-0145',
      status: 'CONNECTED', quality_score: { score: 'GREEN' }, whatsapp_business_manager_messaging_limit: 'TIER_1K',
    },
  ]

  TEMPLATES = {
    en: [
      ['300000000000001', 'order_confirmation', 'UTILITY', 'Hi {{1}}, thanks for your order! We are preparing it and will let you know when it ships.'],
      ['300000000000002', 'back_in_stock', 'MARKETING', 'Good news, {{1}}: the item you liked is back in stock. Order it before it runs out again.'],
      ['300000000000003', 'feedback_request', 'MARKETING', 'Hi {{1}}, how was your order? Reply with a number from 1 to 5.'],
    ],
    es: [
      ['300000000000001', 'confirmacion_pedido', 'UTILITY', 'Hola {{1}}, ¡gracias por tu pedido! Lo estamos preparando y te avisaremos cuando salga.'],
      ['300000000000002', 'vuelve_a_estar_disponible', 'MARKETING', 'Buenas noticias, {{1}}: el producto que te gustó volvió a estar disponible. Pídelo antes de que se agote.'],
      ['300000000000003', 'pedido_opinion', 'MARKETING', 'Hola {{1}}, ¿qué tal tu pedido? Responde con un número del 1 al 5.'],
    ],
  }

  def self.templates_for(locale)
    TEMPLATES.fetch(locale.to_sym, TEMPLATES[:en]).map do |id, name, category, body|
      {
        id:, name:, category:, status: 'APPROVED', language: locale.to_s, quality_score: { score: 'GREEN' },
        components: [{ type: 'BODY', text: body }],
      }
    end
  end

  module Client
    def get(url: @url, **)
      case url.to_s
      when %r{/phone_numbers\z}
        WhatsApp::Client::Response.new({ code: 200, data: HelpCaptureMetaStub::PHONE_NUMBERS })
      when %r{/message_templates\z}
        WhatsApp::Client::Response.new({ code: 200, data: HelpCaptureMetaStub.templates_for(I18n.locale), paging: {} })
      else
        raise "Help capture stub: unexpected Meta read #{url}"
      end
    end
  end

  module Integration
    # Like the real connect, a successful signup replaces the wizard's draft profiles.
    def integrate
      profile = @business.whatsapp_profiles.kept.find_by!(business_account_id: HelpCaptureMetaStub::WABA_ID)

      drafts = WhatsApp::Profile.where(business: @business, state: :draft)
      @business.integrations.where(integratable: drafts).delete_all
      drafts.delete_all

      ApplicationResult.new(success: true, message: :embed_success, record: profile)
    end
  end
end

if Rails.env.development? && ENV['HELP_CAPTURE_META_STUB'] == '1'
  Rails.application.config.to_prepare do
    WhatsApp::Client.prepend(HelpCaptureMetaStub::Client) unless WhatsApp::Client < HelpCaptureMetaStub::Client
    WhatsApp::Integration.prepend(HelpCaptureMetaStub::Integration) unless WhatsApp::Integration < HelpCaptureMetaStub::Integration
  end
end
