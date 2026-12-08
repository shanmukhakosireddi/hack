export type AgentStep={id:string;name:string;detail:string;duration:number};
export const agentSteps:AgentStep[]=[
 {id:"image",name:"Image Analysis Agent",detail:"Inspecting visual attributes, dominant colors and object category",duration:850},
 {id:"description",name:"Description Analysis Agent",detail:"Comparing item descriptions and distinctive details",duration:700},
 {id:"location",name:"Location Intelligence Agent",detail:"Checking venue proximity and report timestamps",duration:650},
 {id:"decision",name:"Match Decision Agent",detail:"Combining evidence and ranking candidate reports",duration:900},
 {id:"verify",name:"Ownership Verification Agent",detail:"Preparing item-specific ownership questions",duration:700}
];
export const verificationQuestions=[
 "What is one distinctive mark, sticker or scratch on the item?",
 "What was inside or attached to the item that is not visible in the photo?",
 "Where exactly do you believe you last had the item?"
];
