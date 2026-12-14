import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Contact from "@/pages/Contact";

const renderForm = (path = "/contact") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Contact />
    </MemoryRouter>,
  );

const fill = () => {
  fireEvent.change(screen.getByLabelText(/^name/i), { target: { value: "Sipho Dlamini" } });
  fireEvent.change(screen.getByLabelText(/^email/i), { target: { value: "sipho@example.co.za" } });
  fireEvent.change(screen.getByLabelText(/what can we help with/i), { target: { value: "gym-management" } });
  fireEvent.change(screen.getByLabelText(/business requirements/i), { target: { value: "Please show me the gym system." } });
};

let fetchMock: ReturnType<typeof vi.fn>;
beforeEach(() => {
  fetchMock = vi.fn();
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(Date, "now").mockReturnValue(1_000_000);
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("Contact form", () => {
  it("shows validation errors and does not submit invalid data", async () => {
    renderForm();
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    expect(await screen.findByText(/please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/valid email/i)).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.getByLabelText(/^name/i)).toHaveAttribute("aria-invalid", "true");
  });

  it("shows success only after the API confirms delivery", async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    renderForm();
    fill();
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    expect(await screen.findByText(/your message has been sent/i)).toBeInTheDocument();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/contact");
    const body = JSON.parse(init.body);
    expect(body).toMatchObject({ name: "Sipho Dlamini", topic: "gym-management", website: "", consultation: false, marketingConsent: false });
    expect(body.idempotencyKey).toMatch(/^[0-9a-f-]{36}$/);
  });

  it("sends consultation and marketing consent separately, never pre-ticked", async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    renderForm();
    const consent = screen.getByLabelText(/receive occasional emails/i) as HTMLInputElement;
    expect(consent.checked).toBe(false);
    fill();
    fireEvent.click(screen.getByLabelText(/free, no-obligation consultation/i));
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    await screen.findByText(/your message has been sent/i);
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body).toMatchObject({ consultation: true, marketingConsent: false });
  });

  it("shows an error with direct contact details when delivery fails", async () => {
    fetchMock.mockResolvedValue(new Response(JSON.stringify({ ok: false, error: "not_configured" }), { status: 503 }));
    renderForm();
    fill();
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/temporarily unavailable/i);
    expect(screen.queryByText(/your message has been sent/i)).not.toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("info@nextgenintelligence.co.za");
  });

  it("handles network failures", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
    renderForm();
    fill();
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/couldn't reach our server/i);
  });

  it("pre-selects the topic from the URL", () => {
    renderForm("/contact?topic=proplyst");
    expect(screen.getByLabelText(/what can we help with/i)).toHaveValue("proplyst");
  });

  it("disables the button while sending", async () => {
    let resolve!: (r: Response) => void;
    fetchMock.mockReturnValue(new Promise<Response>((r) => (resolve = r)));
    renderForm();
    fill();
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));
    await waitFor(() => expect(screen.getByRole("button", { name: /sending/i })).toBeDisabled());
    resolve(new Response(JSON.stringify({ ok: true })));
    expect(await screen.findByText(/your message has been sent/i)).toBeInTheDocument();
  });
});

describe("Contact form while email delivery is not configured", () => {
  it("offers direct email and phone instead of a form that could falsely succeed", async () => {
    vi.stubEnv("VITE_CONTACT_ENABLED", "");
    vi.resetModules();
    const { default: ContactDisabled } = await import("@/pages/Contact");
    render(
      <MemoryRouter initialEntries={["/contact"]}>
        <ContactDisabled />
      </MemoryRouter>,
    );
    const notice = screen.getByText(/temporarily unavailable/i).closest("[role=status]") as HTMLElement;
    expect(notice).not.toBeNull();
    expect(within(notice).getByRole("link", { name: /email info@nextgenintelligence\.co\.za/i })).toHaveAttribute("href", expect.stringContaining("mailto:info@nextgenintelligence.co.za"));
    expect(within(notice).getByRole("link", { name: /call 083 786 6021/i })).toHaveAttribute("href", "tel:+27837866021");
    expect(screen.queryByRole("button", { name: /send message/i })).toBeNull();
    vi.unstubAllEnvs();
  });

  it("still submits where crypto.randomUUID is unavailable (non-secure context, older Safari)", async () => {
    const original = crypto.randomUUID;
    Object.defineProperty(crypto, "randomUUID", { value: undefined, configurable: true });
    try {
      fetchMock.mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
      renderForm();
      fill();
      fireEvent.click(screen.getByRole("button", { name: /send message/i }));
      await screen.findByText(/your message has been sent/i);
      expect(JSON.parse(fetchMock.mock.calls[0][1].body).idempotencyKey).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    } finally {
      Object.defineProperty(crypto, "randomUUID", { value: original, configurable: true });
    }
  });
});
