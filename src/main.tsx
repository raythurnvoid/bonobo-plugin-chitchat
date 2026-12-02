import { bonobo_connect } from "bonobo-plugin-sdk/frontend";
import { createRoot } from "react-dom/client";
import { App, ChatErrorBoundary } from "./app";
import { ChatSessionProvider, chitchat_backend } from "./session";
import "./chitchat.css";

function BootScreen(props: { message: string; isError?: boolean }) {
	return (
		<div
			className={props.isError ? "boot-screen is-error" : "boot-screen"}
			role={props.isError ? "alert" : "status"}
			aria-live={props.isError ? undefined : "polite"}
		>
			{props.message}
		</div>
	);
}

const container = document.getElementById("root");
if (!container) {
	// Unreachable: index.html always ships the #root element.
	throw new Error("index.html is missing the #root element");
}
const root = createRoot(container);
root.render(<BootScreen message="Connecting…" />);

bonobo_connect().then(
	(client) => {
		// The context is a union; Chitchat is only embedded as a page.
		if (client.context.kind === "page") {
			document.title = client.context.pageTitle;
		}
		// A host missing from hosts.json has no Chitchat backend. Make no call at all, so its page
		// token never reaches another host's backend.
		const backend = chitchat_backend(client.apiOrigin);
		if (!backend) {
			root.render(<BootScreen message={`Chitchat has no backend for this host (${client.apiOrigin}).`} isError />);
			return;
		}
		root.render(
			<ChatErrorBoundary client={client}>
				<ChatSessionProvider client={client} backend={backend}>
					<App client={client} />
				</ChatSessionProvider>
			</ChatErrorBoundary>,
		);
	},
	(error: unknown) => {
		root.render(<BootScreen message={error instanceof Error ? error.message : String(error)} isError />);
	},
);
