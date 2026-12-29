/* One common transfer task per journal; accessible to every representation mode. */
const consolidations={
 dog:{
 scenario:"During recess, you notice a bird tangled in a net. Your friend wants to pull it free immediately.",
 question:"What would you do instead? Explain how your action meets the bird's needs while keeping both of you safe. How does this show Responsibility?",
 stems:["I would…","The bird needs… My action helps because…","This shows responsibility because…"],
 check:"Name a safe action, explain how it helps the living thing and link it to Responsibility.",
 model:"I would keep a safe distance and tell a trusted adult, so someone trained can help the bird without hurting it further. I show responsibility by noticing its needs and getting suitable help.",
 developing:"I would tell a teacher because the bird needs help."
 },
 insects:{
 scenario:"Your school's canteen is considering an approved insect-based snack. A poster says it will always use fewer resources than other snacks.",
 question:"Would you recommend exploring the idea? Give one possible benefit, one concern, and one piece of evidence you would check before deciding.",
 stems:["I would / would not explore it because…","One concern is…","Before deciding, I would compare or check…"],
 check:"Support a decision with a realistic possible benefit, a concern and evidence you would seek.",
 model:"I would explore the idea because some insects supply protein, but some people may be allergic. I would compare the resources used to produce equal amounts of food before accepting the poster's claim.",
 developing:"I would explore it because insects can be food, but I want to check whether it is safe."
 },
 "animal-vea":{
 scenario:"A classmate says, ‘All cockroaches are useless. We should get rid of every one of them, even in the forest.’",
 question:"Use a fact you learnt to respond to your classmate. What would you do when you see one outdoors, and how does considering the evidence show Open-mindedness?",
 stems:["One fact I learnt is…","Outdoors, I would…","I show open-mindedness by…"],
 check:"Use an actual role of the animal, suggest safe behaviour and explain how evidence changes a judgement.",
 model:"Some forest cockroaches break down dead plant matter, although cockroaches indoors can be pests. I would observe a forest cockroach from a safe distance and leave it alone. Open-mindedness means learning about its role before deciding it is useless.",
 developing:"Some cockroaches help nature, so I would learn more before judging them."
 },
 "animal-extension":{
 scenario:"An engineer wants a model camera that can observe wildlife without being easily noticed.",
 question:"Which animal feature would you use to design the camera cover? Explain how it would help, then describe one fair comparison to test your idea.",
 stems:["I would copy the feature of a…","This helps because…","I would compare… while keeping… the same."],
 check:"Identify a real feature, connect it to a useful function and propose a test with something kept the same.",
 model:"I would use an octopus-inspired cover that matches the surroundings, making the camera harder to notice. In the same model habitat, I would compare a matching cover with a contrasting cover from the same viewing distance.",
 developing:"I would use camouflage because the camera would blend in."
 },
 "plant-vea":{
 scenario:"A classmate waters a potted plant every day, even when its soil is very wet. The leaves are starting to droop.",
 question:"What would you advise your classmate to do before watering again? Explain using what you know about different plants' needs, and how your advice shows Care and Concern.",
 stems:["I would suggest…","Different plants need… so…","This shows care and concern because…"],
 check:"Suggest checking the plant's needs rather than guessing, explain why and connect the action to Care and Concern.",
 model:"I would ask our teacher to check the care instructions and growing conditions before adding more water. Different plants need different amounts of water, and drooping can have different causes. Care and concern means choosing an action that actually helps the plant.",
 developing:"I would ask the teacher before watering again because the soil is already wet."
 },
 "plant-extension":{
 scenario:"A pitcher plant is kept in a dark cupboard but catches small insects. After some time it is not growing well.",
 question:"Explain why catching insects may not be enough for the plant. What one change would you suggest, and why?",
 stems:["The insects provide…","The plant still needs… because…","I would change…"],
 check:"Distinguish extra nutrients from food made using light, and suggest a relevant change.",
 model:"The insects supply extra nutrients, but the plant still needs light to make its own food. I would ask the teacher to move it to a suitable light condition, because catching prey does not replace light.",
 developing:"I would give it suitable light because it is still a plant."
 },
 "bacteria-vea":{
 scenario:"At lunch, one friend says yoghurt must be harmful because it contains bacteria. Another says that because some bacteria are useful, there is no need to wash hands.",
 question:"How would you respond to both friends using a fact from the journal? Explain how considering different evidence demonstrates Open-mindedness.",
 stems:["To the first friend, I would say… because…","To the second friend, I would say…","Open-mindedness means…"],
 check:"Use a helpful example, recognise that some bacteria can cause illness, and connect both ideas to evidence-based judgement.",
 model:"Certain bacteria help make yoghurt, so their presence does not mean yoghurt is harmful. Some bacteria can cause illness, so we should still wash our hands. Open-mindedness means considering both facts instead of assuming that all bacteria are the same.",
 developing:"Some bacteria help us but some cause illness. I would remind my friends to wash their hands."
 },
 "bacteria-extension":{
 scenario:"In a virtual experiment, two identical cups contain the same amount of milk. Both are kept in the same suitable conditions, but only Cup A has selected yoghurt-making bacteria added. Cup A thickens more than Cup B.",
 question:"What does this result suggest about the role of the bacteria? Use the comparison as evidence. What further observation could help scientists check their explanation?",
 stems:["The result suggests…","I know this because Cup A… while Cup B…","Scientists could also observe…"],
 check:"Use the difference between the two cups as evidence and suggest a relevant further observation.",
 model:"The selected bacteria help change the milk. Cup A thickened more even though the other conditions were the same. Scientists could also compare how the acidity changes in the two cups using safe laboratory methods.",
 developing:"The bacteria probably helped make the milk thicker, because only Cup A had bacteria added."
 },
 "fungi-vea":{
 scenario:"Your group sees fungi on a decaying log and makes a poster: ‘Mushrooms are miracle workers! All fungi are useful and all mushrooms are safe to eat.’",
 question:"Rewrite the claim so it is scientifically accurate. Explain the evidence behind your revision and why correcting the poster shows Integrity, even if the original sounds more exciting.",
 stems:["A more accurate message is…","The evidence is…","Correcting the poster shows integrity because…"],
 check:"Make a fair claim about fungi, give a specific useful role, and explain why honesty matters.",
 model:"Many fungi are useful because they break down dead matter, as seen on decaying logs, but some fungi are harmful and some mushrooms are poisonous. I would correct the poster because integrity means sharing accurate facts rather than exciting claims that could mislead others.",
 developing:"Some fungi help break down dead wood, but not every mushroom is safe to eat. I would correct the poster."
 },
 "fungi-extension":{
 scenario:"A school needs to send a fragile model on a rainy day. In a fictional fair test, both a mycelium package and a plastic foam package protect the model in a drop test. Water reaches the model through the mycelium sample but not through the plastic foam sample.",
 question:"Which package would you choose for this delivery, or how would you adapt one? Use two pieces of test evidence to explain your choice. What further test would help you decide?",
 stems:["I would choose / adapt…","Both packages…, but only…","I would also test…"],
 check:"Use the drop and water results to justify a design decision, then suggest one relevant further test.",
 model:"I would choose the foam sample for this rainy delivery because both samples protected the model in the drop test, but only the foam sample kept it dry. I would test how well a water-resistant outer layer protects the mycelium sample to see if that design could work too.",
 developing:"I would choose foam for this delivery because it kept the model dry."
 },
 "materials-vea":{
 scenario:"After a class party, your group has a clean cardboard carton that is still sturdy enough to store light craft supplies and a greasy paper food box that cannot be cleaned. A friend says both should go into the blue recycling bin because they are made of paper.",
 question:"What would you do with each box, and why? Use the condition and properties of the materials to explain your decisions. How would your choices show Responsibility towards the environment?",
 stems:["I would… the clean carton because…","I would… the greasy box because…","This shows responsibility because…"],
 check:"Suggest a suitable reuse for the clean carton and correct disposal for contaminated paper; explain how both choices reduce unnecessary waste or contamination.",
 model:"I would reuse the sturdy, clean carton to store light craft supplies, which avoids buying another box. I would put the greasy paper box in general waste because it cannot be cleaned and could contaminate recyclables. I show responsibility by reducing waste and sorting it correctly.",
 developing:"I would reuse the clean carton and put the greasy box in general waste because it is dirty."
 },
 "materials-extension":{
 scenario:"For a school dance performance, the mascot needs a costume sleeve that can bend when the elbow moves and stretch slightly without losing its shape. In a fictional fair test, fabric A bends easily but hardly stretches. Fabric B bends easily and stretches before returning to its original shape.",
 question:"Which fabric would you choose for the costume sleeve, and why? Use two observations as evidence. What test on the completed sleeve would help you decide whether your choice works well?",
 stems:["I would choose fabric… because…","Both fabrics…, but only…","I would test the completed sleeve by…"],
 check:"Compare the bending and stretching observations, explain how the chosen material helps the sleeve move, and suggest a relevant test of the finished sleeve.",
 model:"I would choose fabric B because both fabrics bend easily, but only B stretches and returns to its shape. This can help the sleeve move with the elbow. I would repeatedly bend the sleeve on a costume model to see whether it moves freely and keeps its shape.",
 developing:"I would choose B because it bends and stretches. I would check if the sleeve can move with the elbow."
 },
 "plant-cycles-vea":{
 scenario:"At the school canteen, a friend takes more bean vegetables than they need and says, ‘It does not matter if we waste them. Farmers can just grow more straight away!’",
 question:"How would you respond? Use at least two stages of a bean plant's life cycle to explain why food takes time and care to grow. Suggest one realistic action you can take to show Gratitude for the effort behind our food.",
 stems:["A bean plant first… then…","Growing food takes time and care because…","I can show gratitude by…"],
 check:"Describe two stages in the correct order, explain the effort or time needed, and link one realistic action to appreciation of the people who grow our food.",
 model:"A bean seed germinates and grows into a young plant before becoming an adult plant that can form flowers and pods. Farmers have to care for the plants as they grow. I can thank the people who grow our food and ask for a suitable serving, with more if I need it, because I appreciate their effort.",
 developing:"Beans grow from seeds into young plants. Farmers need time to grow them, so I would avoid taking food I do not need."
 },
 "plant-cycles-extension":{
 scenario:"An astronaut team harvested every lettuce plant before flowering and has no spare seeds. The next space mission needs a crop that can provide food and seeds for the following generation. The spacecraft has a growing chamber with a water supply and LED lights.",
 question:"Why is the team unable to collect new seeds from the harvested plants? Suggest a plan using a flowering food crop that can provide seeds for another generation. Explain why the LED lights and water supply matter as the plants grow.",
 stems:["The harvested lettuce plants did not…","For the next mission, I would let some plants…","The lights and water supply matter because…"],
 check:"Link flowers and fruits to seed production, propose keeping some flowering crops until mature seeds develop, and explain the roles of light and water in growing plants.",
 model:"The lettuce was harvested before flowering, so it did not develop new seeds. I would grow bean plants and allow some to produce flowers and mature pods with seeds for future crops. Seeds need water to germinate under suitable conditions, and young green plants need light to make food and grow well. The water supply helps the plants continue growing.",
 developing:"The lettuce did not form seeds. I would keep some bean plants until they have pods with seeds, and give them water and light."
 },
 "animal-cycles-vea":{
 scenario:"It rained over the weekend. Your group notices an unused bucket with water in the school garden. A friend says, ‘Just pour it out and leave the bucket upright. We don't need to check it again because the water will be gone.’",
 question:"What would you tell your friend? Use the mosquito's life cycle to explain why removing water helps, why simply emptying the bucket once may not be enough, and what safe action you can take to show Responsibility towards the school community.",
 stems:["Removing water helps because the larva and pupa…","Emptying it once may not be enough because…","I show responsibility by…"],
 check:"Link water to larva and pupa development; explain that eggs can remain on container walls or rain can refill the bucket; propose safe adult help and connect this to protecting others.",
 model:"Larvae and pupae live in water, so removing standing water helps stop them from developing into adult mosquitoes. Eggs can remain on the bucket wall and rain could refill it. I would inform a teacher so an adult can clean it and store it upside down under shelter. Checking and reporting possible breeding sites shows responsibility because our actions can help protect the school community.",
 developing:"Mosquito larvae live in water, so I would tell a teacher about the bucket. It may collect rain again."
 },
 "animal-cycles-extension":{
 scenario:"A museum has a fictional record of an unfamiliar insect. An egg hatches into a young form. The young insect feeds and grows. Later it becomes a pupa attached to a leaf, then a winged adult emerges. A visitor says it must be a dragonfly because the adult has wings.",
 question:"Do you agree with the visitor's reasoning? Use the observed stages to compare this insect's life cycle with a dragonfly and a ladybird. Explain which evidence is more useful than simply seeing wings, and suggest one observation you would need before identifying its exact species.",
 stems:["I do not agree / agree because the record shows…","Compared with a dragonfly…, but like a ladybird…","To identify the exact species, I would observe / compare…"],
 check:"Use evidence of a pupa to identify a four-stage pattern, contrast with the dragonfly's three-stage pattern, recognise the ladybird's similar pattern and explain why the pattern or wings alone cannot identify an exact species.",
 model:"I disagree. The observed larva becomes a pupa, then an adult, so the insect has the same four main life stages as a ladybird. A dragonfly has a nymph but no pupa. The pupa is more useful evidence about the life-cycle pattern than wings alone. To identify the exact species, I would compare the adult's body shape and wing patterns with a reliable identification guide.",
 developing:"The insect has a pupa like a ladybird and not a dragonfly. I would look at its body and compare it with a guide."
 },
 "magnets-vea":{
 scenario:"Your group predicts that all metals will be attracted by a magnet. You test a steel clip and an aluminium strip using the same magnet and method. The steel clip is attracted but the aluminium strip is not. Your partner wants to change the aluminium result to match the group's prediction before showing the teacher.",
 question:"What should you tell your partner? Use both observations to explain whether the claim is supported. Explain what you would do if the group doubts the unexpected result and how your decision demonstrates Integrity.",
 stems:["The claim is / is not supported because…","If we are unsure, I would…","I demonstrate Integrity by…"],
 check:"Use both observations, revise the all-metals claim, suggest checking and repeating with the same method without altering records, and explain why honest evidence matters.",
 model:"The claim is not supported because the steel clip was attracted but the aluminium strip was not. I would record both results honestly and check our method, then repeat the test using the same magnet and method if we are unsure. I would update the claim to say some metals are magnetic, not all. Integrity means sharing what we really observed, rather than changing results to match what we hoped to see.",
 developing:"Only the steel clip was attracted, so not all metals are magnetic. I would leave the results as they are and repeat the test."
 },
 "magnets-extension":{
 scenario:"A group builds a guided model train with its south pole facing down and a north pole facing up on the track. It is pulled towards the track. They reverse the track magnet and the light model is supported above the track. When they remove its side guides, it tips sideways. The model does not move forward by itself.",
 question:"Explain why reversing the track magnet changed what happened using the facing magnetic poles. Use the tipping observation to explain the purpose of the guides, and suggest what else a real maglev train needs to travel forward.",
 stems:["Initially S faces N, so… After reversing…","The model tipped because… The guides help…","To travel forward, a real train also needs…"],
 check:"Correctly explain unlike-pole attraction and like-pole repulsion, use tipping evidence to explain guidance, and distinguish lift from a separate forward force or propulsion system.",
 model:"At first S faced N, so the magnets attracted. When the track magnet was reversed, S faced S, so they repelled and the light guided model was lifted. Removing the guides caused the model to tip, showing that the guides help it stay aligned. Lift alone does not move the train forward, so real maglev trains need a powered propulsion system to provide a force along the guideway.",
 developing:"S and N attract, while S and S repel. The guides prevent tipping. A real train needs a force to move forward."
 }
};
