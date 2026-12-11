import { WorkspaceComponent } from 'tabby-core';

export { WorkspaceComponent };

export function isWorkspaceTab(tab: unknown): tab is WorkspaceComponent {
    return tab instanceof WorkspaceComponent;
}
