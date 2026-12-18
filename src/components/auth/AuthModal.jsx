import { useEffect, useState } from "react";
import {
  Alert,
  AlertDescription,
  AlertIcon,
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Icon,
  IconButton,
  Image,
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalOverlay,
  SimpleGrid,
  Stack,
  Text,
} from "@chakra-ui/react";
import {
  FiArrowLeft,
  FiEye,
  FiEyeOff,
  FiHash,
  FiLock,
  FiMail,
  FiShield,
  FiUser,
} from "react-icons/fi";
import { useDispatch } from "react-redux";
import {
  loginAction,
  requestPasswordReset,
  resetPassword,
  signupAction,
} from "../../redux/authReducer/auth.action";
import { StatusPanel } from "./AuthStatusPopup";

const COPY = {
  login: {
    title: "Welcome back",
    subtitle: "Log in to pick up where you left off.",
    submit: "Log in",
    switchText: "New to Musicose?",
    switchAction: "Create an account",
  },
  signup: {
    title: "Create your account",
    subtitle: "Join Musicose for faster checkout and exclusive deals.",
    submit: "Create account",
    switchText: "Already have an account?",
    switchAction: "Log in",
  },
  forgot: {
    title: "Forgot password?",
    subtitle: "Enter your email and we'll send you a 6-digit code.",
    submit: "Send code",
  },
  reset: {
    title: "Reset your password",
    subtitle: "Enter the code from your email and choose a new password.",
    submit: "Reset password",
  },
};

const MIN_PASSWORD_LENGTH = 6;

const ACCOUNT_TYPES = [
  { value: "user", label: "Customer", hint: "Shop & track orders", icon: FiUser },
  { value: "admin", label: "Admin", hint: "Manage the store", icon: FiShield },
];

const EMPTY_FORM = { name: "", email: "", pass: "", type: "user", otp: "", confirmPass: "" };

const fieldStyles = {
  size: "lg",
  borderRadius: "xl",
  bg: "gray.50",
  borderColor: "gray.200",
  fontSize: "md",
  focusBorderColor: "red.400",
  _hover: { borderColor: "gray.300" },
  _placeholder: { color: "gray.400" },
};

function Field({ label, icon, rightElement, ...inputProps }) {
  return (
    <FormControl isRequired>
      <FormLabel fontSize="sm" fontWeight="600" color="gray.700" mb="1.5">
        {label}
      </FormLabel>
      <InputGroup size="lg">
        <InputLeftElement pointerEvents="none">
          <Icon as={icon} color="gray.400" />
        </InputLeftElement>
        <Input {...fieldStyles} {...inputProps} />
        {rightElement}
      </InputGroup>
    </FormControl>
  );
}

function AuthModal({ isOpen, onClose, initialMode = "login", onLoginSuccess }) {
  const dispatch = useDispatch();
  const [mode, setMode] = useState(initialMode);
  const [form, setForm] = useState(EMPTY_FORM);
  const [showPass, setShowPass] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [signupDone, setSignupDone] = useState(false);
  const [resetDone, setResetDone] = useState(false);
  const [info, setInfo] = useState("");

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setForm(EMPTY_FORM);
      setShowPass(false);
      setError("");
      setSignupDone(false);
      setResetDone(false);
      setInfo("");
    }
  }, [isOpen, initialMode]);

  const isLogin = mode === "login";
  const isForgot = mode === "forgot";
  const isReset = mode === "reset";
  const isPasswordFlow = isForgot || isReset;
  const copy = COPY[mode];

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError("");
    setInfo("");
    setShowPass(false);
  };

  const handleChange = (event) => {
    const { name } = event.target;
    // The reset code is digits only
    const value = name === "otp" ? event.target.value.replace(/\D/g, "").slice(0, 6) : event.target.value;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const sendResetCode = async () => {
    setIsSubmitting(true);
    const result = await requestPasswordReset(form.email);
    setIsSubmitting(false);
    if (!result.ok) {
      setError(result.msg);
      return;
    }
    setForm((prev) => ({ ...prev, otp: "", pass: "", confirmPass: "" }));
    switchMode("reset");
    setInfo(result.msg);
  };

  const submitNewPassword = async () => {
    if (form.pass.length < MIN_PASSWORD_LENGTH) {
      setError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
      return;
    }
    if (form.pass !== form.confirmPass) {
      setError("Passwords do not match.");
      return;
    }
    setIsSubmitting(true);
    const result = await resetPassword({ email: form.email, otp: form.otp, pass: form.pass });
    setIsSubmitting(false);
    if (!result.ok) {
      setError(result.msg);
      return;
    }
    setResetDone(true);
  };

  const goToLoginAfterReset = () => {
    setForm({ ...EMPTY_FORM, email: form.email });
    setResetDone(false);
    switchMode("login");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isForgot) return sendResetCode();
    if (isReset) return submitNewPassword();
    setIsSubmitting(true);

    const result = isLogin
      ? await dispatch(loginAction({ email: form.email, pass: form.pass }))
      : await dispatch(signupAction(form));

    setIsSubmitting(false);

    if (!result.ok) {
      setError(result.msg);
      return;
    }

    if (isLogin) {
      onClose();
      onLoginSuccess?.();
    } else {
      setSignupDone(true);
    }
  };

  const goToLoginAfterSignup = () => {
    setForm({ ...EMPTY_FORM, email: form.email });
    setSignupDone(false);
    switchMode("login");
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      isCentered
      motionPreset="slideInBottom"
      scrollBehavior="inside"
    >
      <ModalOverlay bg="blackAlpha.600" backdropFilter="blur(6px)" />
      <ModalContent
        mx="4"
        maxW="440px"
        borderRadius="2xl"
        overflow="hidden"
        boxShadow="0 25px 60px rgba(15, 23, 42, 0.35)"
      >
        <ModalCloseButton
          zIndex="2"
          top="3"
          right="3"
          borderRadius="full"
          color={signupDone || resetDone ? "gray.500" : "white"}
          _hover={{ bg: signupDone || resetDone ? "gray.100" : "whiteAlpha.300" }}
        />

        {resetDone ? (
          <ModalBody p="0">
            <StatusPanel
              title="Password updated!"
              message={`You can now log in to ${form.email} with your new password.`}
              actionLabel="Continue to login"
              onAction={goToLoginAfterReset}
            />
          </ModalBody>
        ) : signupDone ? (
          <ModalBody p="0">
            <StatusPanel
              title="Account created!"
              message={`Welcome to Musicose${
                form.name ? `, ${form.name.trim().split(" ")[0]}` : ""
              }. Log in with ${form.email} to get started.`}
              actionLabel="Continue to login"
              onAction={goToLoginAfterSignup}
            />
          </ModalBody>
        ) : (
          <>
            <Box
              position="relative"
              px="8"
              pt="8"
              pb={isPasswordFlow ? "8" : "16"}
              color="white"
              bg="linear-gradient(135deg, #111827 0%, #1f2937 55%, #7f1d1d 100%)"
              overflow="hidden"
            >
              <Box
                position="absolute"
                top="-60px"
                right="-40px"
                boxSize="180px"
                borderRadius="full"
                bg="red.500"
                opacity="0.25"
                filter="blur(40px)"
              />
              <Image
                src="/musicose-logo-white.svg"
                alt="Musicose"
                h="28px"
                mb="6"
                position="relative"
              />
              <Text fontSize="2xl" fontWeight="800" position="relative">
                {copy.title}
              </Text>
              <Text mt="1" fontSize="sm" color="whiteAlpha.800" position="relative">
                {copy.subtitle}
              </Text>
            </Box>

            <ModalBody
              px="8"
              pt={isPasswordFlow ? "6" : "0"}
              pb="8"
              mt={isPasswordFlow ? "0" : "-10"}
              position="relative"
            >
              <Flex
                bg="white"
                p="1"
                borderRadius="xl"
                boxShadow="0 10px 30px rgba(15, 23, 42, 0.12)"
                mb="6"
                display={isPasswordFlow ? "none" : "flex"}
              >
                {["login", "signup"].map((tab) => (
                  <Button
                    key={tab}
                    flex="1"
                    size="md"
                    borderRadius="lg"
                    fontWeight="700"
                    bg={mode === tab ? "#111827" : "transparent"}
                    color={mode === tab ? "white" : "gray.500"}
                    _hover={{ bg: mode === tab ? "#111827" : "gray.100" }}
                    onClick={() => switchMode(tab)}
                  >
                    {tab === "login" ? "Log in" : "Sign up"}
                  </Button>
                ))}
              </Flex>

              <form onSubmit={handleSubmit}>
                <Stack spacing="4">
                  {error && (
                    <Alert status="error" borderRadius="xl" fontSize="sm" py="2.5">
                      <AlertIcon />
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  {info && !error && (
                    <Alert status="success" borderRadius="xl" fontSize="sm" py="2.5">
                      <AlertIcon />
                      <AlertDescription>{info}</AlertDescription>
                    </Alert>
                  )}

                  {mode === "signup" && (
                    <Field
                      label="Full name"
                      icon={FiUser}
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      autoComplete="name"
                    />
                  )}

                  <Field
                    label="Email address"
                    icon={FiMail}
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    isReadOnly={isReset}
                    {...(isReset && { bg: "gray.100", color: "gray.600", focusBorderColor: "gray.200" })}
                  />

                  {isReset && (
                    <Field
                      label="6-digit code"
                      icon={FiHash}
                      name="otp"
                      value={form.otp}
                      onChange={handleChange}
                      placeholder="Enter the code"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      autoFocus
                      letterSpacing={form.otp ? "0.3em" : "normal"}
                    />
                  )}

                  {!isForgot && (
                  <Field
                    label={isReset ? "New password" : "Password"}
                    icon={FiLock}
                    type={showPass ? "text" : "password"}
                    name="pass"
                    value={form.pass}
                    onChange={handleChange}
                    placeholder={isLogin ? "Enter your password" : isReset ? `At least ${MIN_PASSWORD_LENGTH} characters` : "Create a password"}
                    autoComplete={isLogin ? "current-password" : "new-password"}
                    rightElement={
                      <InputRightElement>
                        <IconButton
                          size="sm"
                          variant="ghost"
                          borderRadius="full"
                          aria-label={showPass ? "Hide password" : "Show password"}
                          icon={<Icon as={showPass ? FiEyeOff : FiEye} color="gray.500" />}
                          onClick={() => setShowPass((prev) => !prev)}
                        />
                      </InputRightElement>
                    }
                  />
                  )}

                  {isLogin && (
                    <Box
                      as="button"
                      type="button"
                      alignSelf="flex-end"
                      mt="-2"
                      fontSize="sm"
                      fontWeight="600"
                      color="red.500"
                      _hover={{ textDecoration: "underline" }}
                      onClick={() => switchMode("forgot")}
                    >
                      Forgot password?
                    </Box>
                  )}

                  {isReset && (
                    <Field
                      label="Confirm new password"
                      icon={FiLock}
                      type={showPass ? "text" : "password"}
                      name="confirmPass"
                      value={form.confirmPass}
                      onChange={handleChange}
                      placeholder="Type the new password again"
                      autoComplete="new-password"
                    />
                  )}

                  {mode === "signup" && (
                    <Box>
                      <Text fontSize="sm" fontWeight="600" color="gray.700" mb="1.5">
                        Account type
                      </Text>
                      <SimpleGrid columns={2} spacing="3" role="radiogroup">
                        {ACCOUNT_TYPES.map(({ value, label, hint, icon }) => {
                          const selected = form.type === value;
                          return (
                            <Flex
                              key={value}
                              as="button"
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={() => setForm((prev) => ({ ...prev, type: value }))}
                              align="center"
                              gap="3"
                              p="3"
                              textAlign="left"
                              borderRadius="xl"
                              borderWidth="2px"
                              borderColor={selected ? "red.400" : "gray.200"}
                              bg={selected ? "red.50" : "white"}
                              transition="all 0.15s"
                              _hover={{ borderColor: selected ? "red.400" : "gray.300" }}
                            >
                              <Flex
                                boxSize="34px"
                                flexShrink="0"
                                borderRadius="lg"
                                align="center"
                                justify="center"
                                bg={selected ? "red.500" : "gray.100"}
                                color={selected ? "white" : "gray.500"}
                              >
                                <Icon as={icon} />
                              </Flex>
                              <Box>
                                <Text fontSize="sm" fontWeight="700" color="gray.800">
                                  {label}
                                </Text>
                                <Text fontSize="xs" color="gray.500">
                                  {hint}
                                </Text>
                              </Box>
                            </Flex>
                          );
                        })}
                      </SimpleGrid>
                    </Box>
                  )}

                  <Button
                    type="submit"
                    size="lg"
                    mt="2"
                    borderRadius="xl"
                    bg="red.500"
                    color="white"
                    fontWeight="700"
                    boxShadow="0 10px 24px rgba(239, 68, 68, 0.35)"
                    _hover={{ bg: "red.600", transform: "translateY(-1px)" }}
                    _active={{ bg: "red.700", transform: "none" }}
                    isLoading={isSubmitting}
                    loadingText={
                      isLogin ? "Logging in" : isForgot ? "Sending code" : isReset ? "Saving" : "Creating account"
                    }
                  >
                    {copy.submit}
                  </Button>
                </Stack>
              </form>

              {isPasswordFlow ? (
                <Flex mt="6" justify="space-between" fontSize="sm">
                  <Box
                    as="button"
                    type="button"
                    display="flex"
                    alignItems="center"
                    gap="1"
                    fontWeight="600"
                    color="gray.600"
                    _hover={{ color: "gray.900" }}
                    onClick={() => switchMode("login")}
                  >
                    <Icon as={FiArrowLeft} /> Back to login
                  </Box>
                  {isReset && (
                    <Box
                      as="button"
                      type="button"
                      fontWeight="700"
                      color="red.500"
                      _hover={{ textDecoration: "underline" }}
                      onClick={sendResetCode}
                      disabled={isSubmitting}
                    >
                      Resend code
                    </Box>
                  )}
                </Flex>
              ) : (
              <Text mt="6" textAlign="center" fontSize="sm" color="gray.500">
                {copy.switchText}{" "}
                <Box
                  as="button"
                  type="button"
                  fontWeight="700"
                  color="red.500"
                  _hover={{ textDecoration: "underline" }}
                  onClick={() => switchMode(isLogin ? "signup" : "login")}
                >
                  {copy.switchAction}
                </Box>
              </Text>
              )}
            </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}

export default AuthModal;
