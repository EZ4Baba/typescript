enum ActionType {
  Increment = "increment",
  Decrement = "decrement",
}

type IncrementAction = {
  type: ActionType.Increment;
  amount: number;
  timestamp: number;
  user: string;
};
type DecrementAction = {
  type: ActionType.Decrement;
  amount: number;
  timestamp: number;
  user: string;
};

type Action = IncrementAction | DecrementAction;

function reducer(state: number, action: Action) {
  switch (action.type) {
    case ActionType.Increment:
      return state + action.amount;
    case ActionType.Decrement:
      return state - action.amount;
    default:
      const unexpectedAction: never = action;
      throw new Error(`Unhandled action type: ${unexpectedAction}`);
  }
}

const newState = reducer(10, {
  type: ActionType.Increment,
  amount: 5,
  timestamp: Date.now(),
  user: "User1",
});

const newState2 = reducer(newState, {
  type: ActionType.Decrement,
  amount: 3,
  timestamp: Date.now(),
  user: "User2",
});
console.log(newState);
console.log(newState2);
