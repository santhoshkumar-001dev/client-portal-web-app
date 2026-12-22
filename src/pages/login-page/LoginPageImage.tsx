// import { useColorModeValue } from '@/components/ui/color-mode';
// import {
//     Box,
//     Button,
//     Input,
//     VStack,
//     Heading,
// } from "@chakra-ui/react";

// const LoginPageImage = () => {
//     return (
//         <Box
//             h="100vh"
//             w="100vw"
//             bgImage="url('https://source.unsplash.com/1600x900/?architecture,building')"
//             bgSize="cover"
//             bgPosition="center"
//             display="flex"
//             justifyContent="center"
//             alignItems="center"
//         >
//             <Box
//                 bg={useColorModeValue("whiteAlpha.900", "blackAlpha.700")}
//                 p={8}
//                 borderRadius="xl"
//                 boxShadow="xl"
//                 minW="300px"
//             >
//                 <VStack spacing={4}>
//                     <Heading size="lg">Login</Heading>
//                     <Input placeholder="Email" />
//                     <Input type="password" placeholder="Password" />
//                     <Button colorScheme="teal" w="full">
//                         Login
//                     </Button>
//                 </VStack>
//             </Box>
//         </Box>
//     );
// };

// export default LoginPageImage;


import { Box, } from "@chakra-ui/react";

const LoginPageImage = () => {
    return (
        <Box h="100vh" w="100vw" overflow="hidden">
            <video
                autoPlay
                muted
                loop
                playsInline
                style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    zIndex: -1,
                }}
            >
                <source src="/public/2835998-uhd_3840_2160_24fps.mp4" type="video/mp4" />
            </video>

            {/* Login Form */}
            <Box
                position="relative"
                zIndex={1}
                bg="whiteAlpha.800"
                p={8}
                borderRadius="xl"
                boxShadow="xl"
                minW="300px"
                mx="auto"
                mt="20vh"
            >
                {/* same login form as above */}
            </Box>
        </Box>

    );
};

export default LoginPageImage;
