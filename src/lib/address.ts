// Suffixes where the owner's name sits one label further left. Not the full
// public suffix list, just the ones a UK reader is likely to meet.
const TWO_PART = new Set([
  "co.uk", "ac.uk", "gov.uk", "org.uk", "nhs.uk", "police.uk", "sch.uk", "ltd.uk", "me.uk", "net.uk", "plc.uk",
  "uk.com", "com.au", "co.nz", "co.za", "co.in", "co.jp", "com.br", "com.ng", "pages.dev", "web.app",
])

export interface AddressParts {
  before: string
  domain: string
  after: string
}

/** Split a URL or email address around the part somebody actually owns. */
export function readAddress(input: string): AddressParts | null {
  const text = input.trim()
  const scheme = text.match(/^[a-z][a-z0-9+.-]*:\/\//i)?.[0] ?? ""
  const rest = text.slice(scheme.length)
  const end = rest.search(/[/?#]/)
  const authority = end === -1 ? rest : rest.slice(0, end)
  const tail = end === -1 ? "" : rest.slice(end)
  const at = authority.lastIndexOf("@") + 1
  const port = authority.slice(at).match(/:\d+$/)?.[0] ?? ""
  const host = authority.slice(at, authority.length - port.length)
  if (!/^[^\s.]+(\.[^\s.]+)+$/.test(host)) return null

  const labels = host.split(".")
  const lastTwo = labels.slice(-2).join(".").toLowerCase()
  // gov.uk itself is a site people visit, so www.gov.uk belongs to gov.uk.
  const keep = TWO_PART.has(lastTwo) && !/^(www\.)?gov\.uk$/i.test(host) ? 3 : 2
  const domain = labels.slice(-keep).join(".")
  return {
    before: scheme + authority.slice(0, at) + host.slice(0, host.length - domain.length),
    domain,
    after: port + tail,
  }
}
