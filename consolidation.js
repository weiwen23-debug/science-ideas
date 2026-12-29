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
 "plant-vea":{"scenario": "A classmate waters a potted plant every day, even when its soil is very wet. The leaves are starting to droop.", "question": "What would you advise your classmate to do before watering again? Explain using what you know about different plants’ needs, and how your advice shows Responsibility.", "stems": ["I would suggest…", "Different plants need… so…", "This shows Responsibility because…"], "check": "Suggest checking the plant’s needs rather than guessing, explain why and connect the action to Responsibility for living things.", "model": "I would ask our teacher to check the care instructions and growing conditions before adding more water. Different plants need different amounts of water, and drooping can have different causes. Responsibility means choosing an action that actually helps the living thing.", "developing": "I would ask the teacher before watering again because the soil is already wet."},
 "plant-extension":{
 scenario:"A pitcher plant is kept in a dark cupboard but catches small insects. After some time it is not growing well.",
 question:"Explain why catching insects may not be enough for the plant. What one change would you suggest, and why?",
 stems:["The insects provide…","The plant still needs… because…","I would change…"],
 check:"Distinguish extra nutrients from food made using light, and suggest a relevant change.",
 model:"The insects supply extra nutrients, but the plant still needs light to make its own food. I would ask the teacher to move it to a suitable light condition, because catching prey does not replace light.",
 developing:"I would give it suitable light because it is still a plant."
 },
 "bacteria-vea":{"scenario": "A fictional school newsletter says, “Scientists found bacteria on a table, so every bacterium there must be harmful!” A friend wants to share the message without checking.", "question": "What can you conclude from the observation, and what can you not conclude? Use a fact about bacteria and suggest one question or source you would check before sharing the claim. How does this show Healthy Scepticism?", "stems": ["The observation tells us… but not…", "One fact is…", "I would check… because Healthy Scepticism means…"], "check": "Distinguish detecting bacteria from knowing their effects, give a relevant fact, and ask for appropriate evidence rather than accepting the claim.", "model": "The observation shows bacteria were present, but not whether they were harmful. Some bacteria are useful, such as those used in yoghurt. I would ask what kind of bacteria were found and what evidence shows that they cause harm, or check a trusted science source. Healthy Scepticism means questioning a claim before accepting it.", "developing": "Finding bacteria does not mean all are harmful. I would ask how scientists know which ones are harmful."},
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
 "materials-vea":{"scenario": "The library needs a way to carry several lightweight bookmarks to a reading corner without scattering them. You have a clean sturdy cardboard carton, clean flexible fabric and a greasy paper food box.", "question": "Invent a useful solution using one or more suitable objects. Explain how a material property helps your design and why you would avoid the greasy box. How does your new design show Creativity?", "stems": ["I could turn… into…", "The material suits the job because…", "My design shows Creativity because…"], "check": "Propose a relevant new use, connect at least one material property to the purpose, avoid contaminated waste and explain the creative solution.", "model": "I could make a bookmark holder from the sturdy carton and use the flexible fabric as a cover to keep the bookmarks together. The carton can hold light objects and the fabric bends easily. I would avoid the greasy food box because it is dirty. This shows Creativity because I found a useful new job for suitable unwanted materials.", "developing": "I could use the sturdy clean carton to hold the bookmarks, instead of buying a new holder. I would not use the greasy box."},
 "materials-extension":{
 scenario:"For a school dance performance, the mascot needs a costume sleeve that can bend when the elbow moves and stretch slightly without losing its shape. In a fictional fair test, fabric A bends easily but hardly stretches. Fabric B bends easily and stretches before returning to its original shape.",
 question:"Which fabric would you choose for the costume sleeve, and why? Use two observations as evidence. What test on the completed sleeve would help you decide whether your choice works well?",
 stems:["I would choose fabric… because…","Both fabrics…, but only…","I would test the completed sleeve by…"],
 check:"Compare the bending and stretching observations, explain how the chosen material helps the sleeve move, and suggest a relevant test of the finished sleeve.",
 model:"I would choose fabric B because both fabrics bend easily, but only B stretches and returns to its shape. This can help the sleeve move with the elbow. I would repeatedly bend the sleeve on a costume model to see whether it moves freely and keeps its shape.",
 developing:"I would choose B because it bends and stretches. I would check if the sleeve can move with the elbow."
 },
 "plant-cycles-vea":{"scenario": "In a school garden, a group harvests lettuce leaves before the plant flowers but leaves some bean plants until their pods mature. A friend wonders why the two plants are harvested at different times.", "question": "What difference do you notice? Use the life cycle to suggest why the harvest stages are different. Ask one new question about the plants and explain how you could find an answer. How does this show Curiosity?", "stems": ["I noticed…", "This may be because…", "I wonder… I could find out by…"], "check": "Notice the different harvest parts and stages, propose a reasonable explanation, ask an investigable question and suggest a safe observation or trusted source.", "model": "The lettuce leaves can be harvested before flowering, while bean pods develop after flowers. Different crops are grown for different parts. I wonder how many changes I can observe from a bean flower to a mature pod. I could observe a bean plant with my teacher over time and record what I see. This shows Curiosity because I ask questions about a difference I noticed.", "developing": "Lettuce is harvested for leaves and beans for pods. I wonder when the bean pods are ready, so I could observe them growing."},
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
 "magnets-vea":{"scenario": "At a school carnival, a magnetic fishing game uses steel fish tokens and a magnet on a string. In a fictional first trial the magnet is held high above the token and nothing moves. Your friend says the game will never work.", "question": "What would you change first, and why? Explain what you would look for in the next trial. If it still does not work, suggest a thoughtful next step. How would this show Resilience?", "stems": ["I would change… because…", "I would look for…", "If it still failed, I would… This shows Resilience because…"], "check": "Use magnetic attraction or distance to propose a relevant change, describe the observation to look for and a thoughtful next step rather than giving up.", "model": "I would lower the same magnet closer to the steel token because magnetic force is generally stronger at a shorter distance. I would look for the token moving towards the magnet. If it still did not move, I would check the token material or ask the teacher to help test the magnet, changing one feature at a time. This shows Resilience because I use the setback to learn and improve.", "developing": "I would bring the magnet closer and check whether the token moves. If it still fails, I would ask for help and try a useful change."},
 "magnets-extension":{
 scenario:"A group builds a guided model train with its south pole facing down and a north pole facing up on the track. It is pulled towards the track. They reverse the track magnet and the light model is supported above the track. When they remove its side guides, it tips sideways. The model does not move forward by itself.",
 question:"Explain why reversing the track magnet changed what happened using the facing magnetic poles. Use the tipping observation to explain the purpose of the guides, and suggest what else a real maglev train needs to travel forward.",
 stems:["Initially S faces N, so… After reversing…","The model tipped because… The guides help…","To travel forward, a real train also needs…"],
 check:"Correctly explain unlike-pole attraction and like-pole repulsion, use tipping evidence to explain guidance, and distinguish lift from a separate forward force or propulsion system.",
 model:"At first S faced N, so the magnets attracted. When the track magnet was reversed, S faced S, so they repelled and the light guided model was lifted. Removing the guides caused the model to tip, showing that the guides help it stay aligned. Lift alone does not move the train forward, so real maglev trains need a powered propulsion system to provide a force along the guideway.",
 developing:"S and N attract, while S and S repel. The guides prevent tipping. A real train needs a force to move forward."
 }
};
