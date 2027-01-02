export function rupees(paise: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(paise / 100));
}

export function loginToEmail(id: string) {
  const trimmed = id.trim().toLowerCase();
  return trimmed.includes("@") ? trimmed : trimmed + "@icovin.in";
}

/** Only same-site paths, so a crafted ?next= link cannot send visitors elsewhere. */
export function safePath(path: string | null) {
  return path && path.startsWith("/") && !path.startsWith("//") && !path.includes("\\")
    ? path
    : "";
}

export function errorMessage(error: unknown) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message: unknown }).message);
  }
  return "Something went wrong. Please try again.";
}
