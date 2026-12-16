
    const schema = {
  "asyncapi": "2.6.0",
  "info": {
    "title": "Smart Home Event Bus",
    "version": "1.0.0",
    "description": "Асинхронные события между сервисом состояний и сервисом сценариев."
  },
  "servers": {
    "kafka": {
      "url": "kafka.smarthome.local:9092",
      "protocol": "kafka"
    }
  },
  "channels": {
    "device.state.changed": {
      "description": "Событие изменения состояния устройства (публикует сервис состояния)",
      "publish": {
        "summary": "Публикация обновления состояния",
        "message": {
          "name": "DeviceStateChanged",
          "title": "Состояние устройства изменилось",
          "payload": {
            "type": "object",
            "required": [
              "device_id",
              "is_switched_on",
              "changed_at"
            ],
            "properties": {
              "device_id": {
                "type": "integer",
                "example": 10,
                "x-parser-schema-id": "<anonymous-schema-2>"
              },
              "is_switched_on": {
                "type": "boolean",
                "example": true,
                "x-parser-schema-id": "<anonymous-schema-3>"
              },
              "changed_at": {
                "type": "string",
                "format": "date-time",
                "x-parser-schema-id": "<anonymous-schema-4>"
              },
              "reason": {
                "type": "string",
                "example": "sensor_reading",
                "x-parser-schema-id": "<anonymous-schema-5>"
              }
            },
            "x-parser-schema-id": "<anonymous-schema-1>"
          }
        }
      }
    },
    "scenario.state.update": {
      "description": "Команда от сценария на изменение состояния устройства (публикует сервис сценариев)",
      "publish": {
        "summary": "Публикация сценарной команды",
        "message": {
          "name": "ScenarioStateUpdate",
          "title": "Сценарий требует изменить состояние устройства",
          "payload": {
            "type": "object",
            "required": [
              "scenario_version_id",
              "device_id",
              "is_switched_on"
            ],
            "properties": {
              "scenario_version_id": {
                "type": "integer",
                "example": 55,
                "x-parser-schema-id": "<anonymous-schema-7>"
              },
              "device_id": {
                "type": "integer",
                "example": 10,
                "x-parser-schema-id": "<anonymous-schema-8>"
              },
              "is_switched_on": {
                "type": "boolean",
                "example": true,
                "x-parser-schema-id": "<anonymous-schema-9>"
              }
            },
            "x-parser-schema-id": "<anonymous-schema-6>"
          }
        }
      }
    }
  },
  "components": {
    "messages": {
      "DeviceStateChanged": "$ref:$.channels.device.state.changed.publish.message",
      "ScenarioStateUpdate": "$ref:$.channels.scenario.state.update.publish.message"
    }
  },
  "x-parser-spec-parsed": true,
  "x-parser-api-version": 3,
  "x-parser-spec-stringified": true
};
    const config = {"show":{"sidebar":true},"sidebar":{"showOperations":"byDefault"}};
    const appRoot = document.getElementById('root');
    AsyncApiStandalone.render(
        { schema, config, }, appRoot
    );
  