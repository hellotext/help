# Prepares the fictional WhatsApp connection shown in the Connect WhatsApp Help screenshots.
# Local development database only. Meta is never called: the capture server runs with
# HELP_CAPTURE_META_STUB=1 (meta_stub.rb), which answers the wizard's Meta requests with
# demonstration data. No message is sent.
#   bin/rails runner fixture.rb reset            remove every demo WhatsApp profile (start of a locale run)
#   bin/rails runner fixture.rb connected        the profile Meta's signup would leave: integrating, no numbers yet
#   bin/rails runner fixture.rb ready            finish it: active, with the first demo number imported
#   bin/rails runner fixture.rb profile-id       print that profile's hashed ID, for the wizard URLs
#   bin/rails runner fixture.rb locale <en|es>   set the demo user's interface locale
abort 'not development' unless Rails.env.development?

business = Business.find(4)
abort "unexpected business #{business.name}" unless business.name == 'Café Norte'
user = User.find_by!(email: 'design-system@example.test')
waba_id = '100000000000001'

case ARGV[0]
when 'reset'
  # The association's delete_all would nullify business_id, so delete through the model.
  ids = business.whatsapp_profiles.ids
  business.integrations.where(integratable_type: 'WhatsApp::Profile', integratable_id: ids).delete_all
  business.channels.where(channable: WhatsApp::ProfilePhoneNumber.where(profile_id: ids)).delete_all
  WhatsApp::ProfilePhoneNumber.where(profile_id: ids).delete_all
  WhatsApp::Profile.where(id: ids).delete_all
  puts "removed #{ids.size} demo WhatsApp profiles"
when 'connected'
  # What WhatsApp::Integration#connect saves after Meta's signup, with fictional Meta IDs.
  meta_business = Meta::Business.find_or_initialize_by(business:, reference: '400000000000001')
  meta_business.update!(
    name: 'Café Norte', url: 'https://business.facebook.com/settings/info', discarded_at: nil, verification_status: 'not_verified'
  )
  profile = business.whatsapp_profiles.find_or_initialize_by(business_account_id: waba_id)
  profile.update!(
    name: 'Café Norte', state: :integrating, state_updated_at: Time.current, verified: false, creator: user,
    meta_business:, old_meta_business_id: meta_business.reference,
    access_token: 'help-capture-demo-token', expires_at: 1.year.from_now, discarded_at: nil,
    metadata: { 'step' => 'templates' }
  )
  business.integrations.find_or_create_by!(integratable: profile)
  puts "profile #{profile.hashed_id}"
when 'ready'
  profile = business.whatsapp_profiles.find_by!(business_account_id: waba_id)
  number = PhoneNumber.find_or_create_by!(e164: '+15550100123')
  line = profile.phone_numbers.find_or_initialize_by(waid: '200000000000001')
  line.update!(phone_number: number, limit: 1000, quality: 'high', status: 'connected', discarded_at: nil)
  business.channels.find_or_initialize_by(channable: line, technology: Technology.whatsapp, routable: profile).update!(status: :active)
  profile.update!(state: :active, state_updated_at: Time.current)
  puts "profile #{profile.hashed_id} active with #{number.e164}"
when 'profile-id'
  puts business.whatsapp_profiles.find_by!(business_account_id: waba_id).hashed_id
when 'locale'
  user.update_column(:locale, ARGV.fetch(1))
  puts "locale #{user.reload.locale}"
else
  abort 'usage: reset | connected | ready | profile-id | locale <en|es>'
end
