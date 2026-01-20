import { atom, selector } from "recoil";
import type { Claim, ClaimStatus } from "../types";

// Atom for the search input text
export const claimsSearchQueryState = atom<string>({
  key: "claimsSearchQueryState",
  default: "",
});

// Atom for the selected status filter
export const claimsStatusFilterState = atom<ClaimStatus | "All">({
  key: "claimsStatusFilterState",
  default: "All",
});

// Example of a selector to derive state (the filtered list)
export const filteredClaimsState = selector<Claim[]>({
  key: "filteredClaimsState",
  get: ({ get }) => {
    // This is where you would get the full claims list from React Query's cache
    // and then apply the filters from the atoms above.
    // We'll integrate this with the component later.
    const allClaims: Claim[] = []; // Placeholder for now
    const query = get(claimsSearchQueryState).toLowerCase();
    const status = get(claimsStatusFilterState);

    return allClaims.filter((claim) => {
      const matchesQuery =
        claim.number.toLowerCase().includes(query) ||
        claim.holder.toLowerCase().includes(query) ||
        claim.policyNumber.toLowerCase().includes(query);

      const matchesStatus = status === "All" || claim.status === status;

      return matchesQuery && matchesStatus;
    });
  },
});
