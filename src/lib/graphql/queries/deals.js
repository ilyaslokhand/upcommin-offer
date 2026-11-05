import { cache } from "react";
import { fetchGraphQL } from "../client";

const ALL_DEALS_QUERY = `
  query AllDeals($first: Int = 20, $after: String, $where: RootQueryToDealConnectionWhereArgs) {
    deals(first: $first, after: $after, where: $where) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        id
        title
        slug
        date
        finalPrice
        originalPrice
        priceLabel
        discountPercent
        dealType
        couponCode
        isExpired
        affiliateLink
        featuredImage { node { sourceUrl altText } }
        imageUrl
        dealTags { nodes { name slug } }
        terms { nodes { name taxonomyName } }
      }
    }
  }
`;

export async function getAllDeals({
  first = 20,
  after = null,
  where = null,
} = {}) {
  /*
   * Send the deal query to WordPress.
   *
   * revalidate: 300
   * Keep the saved result for a maximum of 5 minutes.
   * This is only a backup if the WordPress webhook fails.
   *
   * tags: ["deals"]
   * Give this saved data the label "deals".
   * Our webhook will use this label to clear old deal data.
   */
  const data = await fetchGraphQL(
    ALL_DEALS_QUERY,
    { first, after, where },
    {
      revalidate: 300,
      tags: ["deals"],
    },
  );
  /*
   * Return the deals and pagination information.
   */
  return {
    deals: data?.deals?.nodes ?? [],
    pageInfo: data?.deals?.pageInfo ?? { hasNextPage: false, endCursor: null },
  };
}

const DEALS_COUNT_QUERY = `
  query DealsCount {
    deals(first: 1000) {
      nodes { id }
    }
  }
`;

export async function getDealsCount() {
  const data = await fetchGraphQL(
    DEALS_COUNT_QUERY,
    {},
    {
      revalidate: 300,

      // Refresh the total count whenever deals are added, removed or updated.
      tags: ["deals"],
    },
  );
  return data?.deals?.nodes?.length ?? 0;
}

// Single deal by slug (for the deal detail page)
const DEAL_BY_SLUG_QUERY = `
  query DealBySlug($slug: ID!) {
    deal(id: $slug, idType: SLUG) {
      id
      title
      databaseId 
      commentCount     
      slug
      date
      finalPrice
      originalPrice
      priceLabel
      discountPercent
      dealType
      couponCode
      affiliateLink
      isExpired
      productDescription
      moreAbout
      featuredImage { node { sourceUrl altText } }
      imageUrl
      terms { nodes { name taxonomyName slug } }
      seo { title description canonicalUrl }
      bankOffers {
        bankName
        offerType
        discountValue
        minPurchase
        maxDiscount
        offerText
      }
    }
  }
`;

export const getDealBySlug = cache(async (slug) => {
  const data = await fetchGraphQL(
    DEAL_BY_SLUG_QUERY,
    { slug },
    {
      revalidate: 300,
      tags: [`deal:${slug}`], // // Save each deal with its own slug label so updating one deal refreshes only that deal.
    },
  );
  return data?.deal ?? null;
});

const STORE_DEALS_QUERY = `
  query StoreDeals($store: String!, $first: Int = 10) {
    deals(first: $first, where: {
      taxQuery: {
        taxArray: [
          { taxonomy: STORE, field: SLUG, terms: [$store], operator: IN }
        ]
      },
      excludeExpired: true
    }) {
      nodes {
        id
        title
        slug
        finalPrice
        originalPrice
        priceLabel
        discountPercent       
        dealType
        affiliateLink
        isExpired
        date
        featuredImage { node { sourceUrl altText } }
        imageUrl
        terms { nodes { name taxonomyName slug } }
      }
    }
  }
`;

export async function getStoreDeals(storeSlug, first = 10) {
  const data = await fetchGraphQL(
    STORE_DEALS_QUERY,
    {
      store: storeSlug,
      first,
    },
    {
      revalidate: 300,

      // Save this list under "deals" so any deal update refreshes it.
      tags: ["deals"],
    },
  );
  return data?.deals?.nodes ?? [];
}
