(function (window) {
  'use strict';

  function formatPhoneE164(rawPhone) {
    var digits = (rawPhone || '').toString().trim().replace(/\D/g, '');
    if (!digits) return '';
    if (digits.startsWith('91') && digits.length === 12) {
      return '+' + digits;
    }
    return '+91' + digits.slice(-10);
  }

  function pushLeadConversion(opts) {
    opts = opts || {};
    var fullName = (opts.name || '').toString().trim();
    var nameParts = fullName ? fullName.split(/\s+/) : [];
    var firstName = nameParts[0] || '';
    var lastName = nameParts.slice(1).join(' ') || '';

    var email = (opts.email || '').toString().trim();
    var phoneNumber = formatPhoneE164(opts.phone);

    var userData = {
      email: email || undefined,
      phone_number: phoneNumber,
      address: {
        first_name: firstName,
        last_name: lastName
      }
    };

    if (typeof window.gtag === 'function') {
      window.gtag('set', 'user_data', userData);
    }

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'lead_submit_success',
      form_name: opts.formName || '',
      user_data: userData
    });
  }

  window.pushLeadConversion = pushLeadConversion;
})(window);
