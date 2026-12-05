/** The signed-in person's farm. Only owners and managers get the join code. */
export interface Farm {
  id: string;
  name: string;
  joinCode?: string;
}
