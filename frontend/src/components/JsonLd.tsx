/** One or more schema.org objects as a `<script type="application/ld+json">`.
 *  `<` is escaped so a string in the data (an article title, an admin-entered
 *  description) can never close the script tag early. */
export default function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}
