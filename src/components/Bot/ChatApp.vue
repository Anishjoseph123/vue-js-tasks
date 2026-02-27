<template>
  <div>
    <SnackBar v-if="renderComp" :SnackBarComponent="SnackBarComponent" />
    <v-card flat height="auto" width="100%">
      <v-toolbar dense height="auto" width="100%" elevation="3">
        <v-toolbar-title class="d-flex justify-space-between pa-2">
          <v-img
            alt="img"
            height="40"
            width="80"
            contain
            style="border-radius: 50%"
            src="data:image/png;base64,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"
          ></v-img>
          <div class="black--text font-weight-bold">OpenAI</div>
        </v-toolbar-title>
        <!-- <v-spacer></v-spacer>
        <v-btn depressed icon dark color="primary">
          <v-icon>mdi-account</v-icon>
        </v-btn> -->
      </v-toolbar>
      <v-card outlined height="auto" width="100%" class="mx-auto">
        <div class="chatbox">
          <v-card
            flat
            height="auto"
            width="100%"
            class="message mx-auto"
            v-for="message in messages"
            :key="message.id"
          >
            <v-card-title>
              <span>Sent:{{ message.sender }}</span>
              <span>Text:{{ message.text }}</span>
            </v-card-title>
          </v-card>
        </div>
        <v-card-text>
          <v-card height="auto" max-width="555" flat class="pa-2 mx-auto">
            <v-row dense no-gutters>
              <v-col cols="12" lg="12" xl="12" xs="12" md="12" sm="12">
                <v-text-field
                  outlined
                  solo
                  color="transparent"
                  dense
                  v-model="userMessage"
                  placeholder="Send a Message..."
                  @keyup.enter="sendMesage"
                >
                  <template v-slot:append>
                    <v-tooltip bottom color="#012">
                      <template v-slot:activator="{ on, attrs }">
                        <v-btn
                          v-on="on"
                          v-bind="attrs"
                          :disabled="userMessage == ''"
                          color="teal darken-3"
                          icon
                          depressed
                          @click="sendMesage"
                        >
                          <v-icon>mdi-send</v-icon>
                        </v-btn>
                      </template>
                      <span>Send a message</span>
                    </v-tooltip>
                  </template>
                </v-text-field>
              </v-col>
            </v-row>
          </v-card>
        </v-card-text>
      </v-card>
    </v-card>
  </div>
</template>

<script>
import axios from "axios";
import SnackBar from "../Extras/SnackBar.vue";
export default {
  components: {
    SnackBar,
  },
  data: () => ({
    SnackBarComponent: {},
    messages: [],
    userMessage: "",
    renderComp: true,
  }),
  methods: {
    async sendMesage() {
      if (this.userMessage.trim() === "") {
        return;
      }
      this.messages.push({ sender: "You", text: this.userMessage });
      const response = await this.sendToOpenAi(this.userMessage);
      this.messages.push({
        sender: "Bot",
        text: response.data.choices[0].text,
      });
      this.userMessage = "";
    },
    async sendToOpenAi(userMessage) {
      try {
        const response = await axios.post(
          "https://api.openai.com/v1/chat/completions",
          // {
          //   prompt: userMessage,
          //   max_tokens: 50,
          // },
          {
            model: "gpt-3.5-turbo", // This is the recommended model for chat applications
            messages: [
              { role: "system", content: "You are a helpful assistant." },
              { role: "user", content: userMessage },
            ],
          },
          {
            headers: {
              Authorization:
                "Bearer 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",
            },
          }
        );

        this.$nextTick(() => {
          this.renderComp = false;
          this.SnackBarComponent = {
            SnackbarVmodel: true,
            SnackbarColor: "success",
            Top: true,
            timeout: 3000,
            SnackbarText: "Success",
          };
          this.renderComp = true;
        });
        return response;
      } catch (error) {
        if (error.response) {
          console.log("Server Error:", error.response.data);
          this.$nextTick(() => {
            this.renderComp = false;
            this.SnackBarComponent = {
              SnackbarVmodel: true,
              SnackbarColor: "error",
              Top: true,
              timeout: 3000,
              SnackbarText: error.response.data.error.message,
            };
            this.renderComp = true;
          });
        } else if (error.request) {
          console.log("No Response from Server:", error.request.data);
          this.$nextTick(() => {
            this.renderComp = false;
            this.SnackBarComponent = {
              SnackbarVmodel: true,
              SnackbarColor: "error",
              Top: true,
              timeout: 3000,
              SnackbarText: error.request.data,
            };
            this.renderComp = true;
          });
        } else {
          console.log("Request Error:", error.message);
          this.$nextTick(() => {
            this.renderComp = false;
            this.SnackBarComponent = {
              SnackbarVmodel: true,
              SnackbarColor: "error",
              Top: true,
              timeout: 3000,
              SnackbarText: error.message,
            };
            this.renderComp = true;
          });
        }
        return {
          data: {
            choices: [
              {
                message: {
                  content: "An Error occurred while processing your request",
                },
              },
            ],
          },
        };
      }
    },
  },
};
</script>

<style></style>
