# Prepares the fictional sender shown in the Help screenshots of the forwarding step.
# Local development database only; no SES call, no email sent.
#   bin/rails runner fixture.rb setup            create or reset the sender (waiting state)
#   bin/rails runner fixture.rb gmail            add a pending Gmail confirmation
#   bin/rails runner fixture.rb locale <en|es>   set the demo user's interface locale
abort 'not development' unless Rails.env.development?

business = Business.find(4)
abort "unexpected business #{business.name}" unless business.name == 'Café Norte'
user = User.find_by!(email: 'design-system@example.test')

case ARGV[0]
when 'setup'
  sender = business.email_senders.kept.find_or_initialize_by(email: 'hola@cafenorte.example')
  sender.assign_attributes(
    name: 'Café Norte', region: 'us-east-1', state: 'active', verified_at: Time.current,
    dkim_tokens: %w[demo1 demo2 demo3], dkim_signing_hosted_zone: 'dkim.us-east-1.amazonses.com', metadata: {}
  )
  sender.build_integration(business:) if sender.respond_to?(:integration) && sender.integration.nil?
  sender.save!
  puts "sender #{sender.hashed_id}"
when 'gmail'
  sender = business.email_senders.kept.find_by!(email: 'hola@cafenorte.example')
  confirmation = {
    'code' => '683920471', 'url' => 'https://mail-settings.google.com/mail/vf-demo', 'account' => sender.email,
    'received_at' => 1.minute.ago.iso8601(3)
  }
  sender.update_column(:metadata, sender.metadata.merge('inbound' => { 'gmail_confirmation' => confirmation }))
  puts 'gmail confirmation set'
when 'locale'
  user.update_column(:locale, ARGV.fetch(1))
  puts "locale #{user.reload.locale}"
else
  abort 'usage: setup | gmail | locale <en|es>'
end
